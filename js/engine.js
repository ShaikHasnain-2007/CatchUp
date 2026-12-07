/**
 * CatchUp: Campus Transit Recovery Engine
 * Proximity, Intersection & Recovery Algorithm
 */

class TransitRecoveryEngine {
  constructor(data) {
    this.data = data || (typeof window !== 'undefined' ? window.CATCHUP_DATA : globalThis.CATCHUP_DATA);
    this.walkingSpeedMpm = (this.data && this.data.meta && this.data.meta.walkingSpeedMpm) || 80; // 80 m/min
  }

  /**
   * Helper to convert "HH:MM AM/PM" to minutes from midnight
   */
  timeToMinutes(timeStr) {
    if (!timeStr) return 0;
    const parts = timeStr.trim().split(/[:\s]/);
    let hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    const modifier = parts[2] ? parts[2].toUpperCase() : "AM";

    if (modifier === "PM" && hours < 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
  }

  /**
   * Helper to convert minutes from midnight to "HH:MM AM/PM"
   */
  minutesToTime(mins) {
    let hours = Math.floor(mins / 60);
    const minutes = Math.floor(mins % 60);
    const modifier = hours >= 12 ? "PM" : "AM";

    if (hours > 12) hours -= 12;
    if (hours === 0) hours = 12;

    const pad = (n) => (n < 10 ? "0" + n : n);
    return `${pad(hours)}:${pad(minutes)} ${modifier}`;
  }

  /**
   * Calculate straight line distance (Haversine in meters) between two coordinates
   */
  calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // meters
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
      Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return Math.round(R * c);
  }

  /**
   * Find all walking reachable stops from current stop (within maxWalkDistMeters)
   */
  getReachableStops(currentStopId, maxWalkDistMeters = 1100) {
    const currentStop = this.data.stops[currentStopId];
    if (!currentStop) return [];

    const reachable = [];

    // 1. Same stop is 0 meters away
    reachable.push({
      stopId: currentStop.id,
      stopName: currentStop.name,
      landmark: currentStop.landmark,
      distanceM: 0,
      walkingTimeMin: 0,
      directions: "Wait at your current boarding shelter for the next passing route",
      isSameStop: true
    });

    // 2. Pre-mapped curated walking connections (with specific street turn instructions)
    const mappedConnections = currentStop.walkingConnections || [];
    const mappedIds = new Set([currentStop.id]);

    mappedConnections.forEach((conn) => {
      const targetStop = this.data.stops[conn.toStopId];
      if (targetStop && conn.distanceM <= maxWalkDistMeters) {
        reachable.push({
          stopId: targetStop.id,
          stopName: targetStop.name,
          landmark: targetStop.landmark,
          distanceM: conn.distanceM,
          walkingTimeMin: conn.walkingTimeMin || Math.ceil(conn.distanceM / this.walkingSpeedMpm),
          directions: conn.directions,
          isSameStop: false
        });
        mappedIds.add(targetStop.id);
      }
    });

    // 3. Fallback Haversine scan for any other stop within proximity
    Object.values(this.data.stops).forEach((otherStop) => {
      if (!mappedIds.has(otherStop.id) && otherStop.lat && otherStop.lng && currentStop.lat && currentStop.lng) {
        const dist = this.calculateHaversineDistance(
          currentStop.lat,
          currentStop.lng,
          otherStop.lat,
          otherStop.lng
        );
        if (dist <= maxWalkDistMeters) {
          const walkMin = Math.ceil(dist / this.walkingSpeedMpm);
          reachable.push({
            stopId: otherStop.id,
            stopName: otherStop.name,
            landmark: otherStop.landmark,
            distanceM: dist,
            walkingTimeMin: walkMin,
            directions: `Walk ${dist}m toward ${otherStop.name} (${otherStop.landmark})`,
            isSameStop: false
          });
          mappedIds.add(otherStop.id);
        }
      }
    });

    return reachable;
  }

  /**
   * Main Recovery Logic:
   * Evaluate missed bus incident and find all feasible rerouting options
   *
   * @param {Object} params
   * @param {string} params.studentRegNo
   * @param {string} params.currentStopId
   * @param {string} params.missedRouteId
   * @param {string} params.missedTimeStr (e.g. "07:24 AM")
   */
  computeRecoveryPlan(arg1, arg2, arg3, arg4) {
    let currentStopId, missedRouteId, missedTimeStr, studentProfile;
    if (typeof arg1 === "object" && arg1 !== null) {
      currentStopId = arg1.currentStopId;
      missedRouteId = arg1.missedRouteId;
      missedTimeStr = arg1.missedTimeStr;
      studentProfile = arg1.studentProfile;
    } else {
      currentStopId = arg1;
      missedRouteId = arg2;
      missedTimeStr = arg3;
      studentProfile = arg4;
    }

    const missedMins = this.timeToMinutes(missedTimeStr);
    const currentStop = this.data.stops[currentStopId];

    if (!currentStop) {
      throw new Error(`Stop ${currentStopId} not found in database`);
    }

    // Step 1: Discover all candidate stops within walking proximity (up to 1100m)
    const reachableStops = this.getReachableStops(currentStopId, 1100);
    const reachableMap = new Map();
    reachableStops.forEach((s) => reachableMap.set(s.stopId, s));

    const candidates = [];

    // Step 2: Scan through all university routes
    this.data.routes.forEach((route) => {
      // Find stops on this route that match any reachable stop
      route.stops.forEach((stopEntry) => {
        if (reachableMap.has(stopEntry.stopId)) {
          const stopInfo = reachableMap.get(stopEntry.stopId);
          const busArrivalMins = stopEntry.minutesFromMidnight || this.timeToMinutes(stopEntry.time);

          // We want buses arriving after missed time, typically between 3 and 35 mins later
          const diffMinutes = busArrivalMins - missedMins;

          // If the bus has not already passed before the missed time
          if (diffMinutes >= 0 && diffMinutes <= 45) {
            // Compute student arrival time at this stop
            const studentArrivalAtStopMins = missedMins + stopInfo.walkingTimeMin;
            const bufferMins = busArrivalMins - studentArrivalAtStopMins;

            // Feasibility check: Can the student reach before the bus departs?
            // Buffer >= 0 means student arrives before or at bus arrival
            const isFeasible = bufferMins >= 0;

            // Lab cutoff check: Arrive campus before 8:30 AM (510 mins)
            const labCutoffMins = 510;
            const campusArrivalMins = route.campusArrivalMinutes || this.timeToMinutes(route.campusArrival);
            const arrivesBeforeLab = campusArrivalMins <= labCutoffMins;
            const minutesBeforeLab = labCutoffMins - campusArrivalMins;

            // Corridor Sister Check: Routes that share corridor stops or are official companion pairs
            const missedRouteObj = this.data.routes.find((r) => r.routeId === missedRouteId);
            const sharesStopWithMissed = missedRouteObj && route.stops.some((s1) =>
              missedRouteObj.stops.some((s2) => s1.stopId === s2.stopId)
            );
            const isCorridorSister = (missedRouteId === "G-17" && route.routeId === "G-4") ||
                                     (missedRouteId === "G-4" && route.routeId === "G-17") ||
                                     sharesStopWithMissed;

            // Calculate confidence score (0 - 100)
            let score = 50;
            if (isFeasible) score += 25;
            if (bufferMins >= 3) score += 15; // healthy safe margin
            if (arrivesBeforeLab) score += 10;
            if (isCorridorSister) score += 30; // Strong preference for staying on the familiar corridor!
            if (stopInfo.isSameStop) score += 10; // no walking required!
            else if (stopInfo.distanceM <= 400) score += 10;
            else if (stopInfo.distanceM <= 600) score += 5;

            // Penalize overly tight buffers
            if (bufferMins >= 0 && bufferMins < 2) score -= 15;
            if (!arrivesBeforeLab) score -= 30;

            score = Math.max(10, Math.min(99, score));

            candidates.push({
              routeId: route.routeId,
              routeName: route.routeName,
              busNumber: route.busNumber,
              driverName: route.driverName,
              driverPhone: route.driverPhone,
              city: route.city,
              targetStopId: stopEntry.stopId,
              targetStopName: stopInfo.stopName,
              targetLandmark: stopInfo.landmark,
              busScheduledTime: stopEntry.time,
              busArrivalMins,
              walkingDistanceM: stopInfo.distanceM,
              walkingTimeMin: stopInfo.walkingTimeMin,
              walkingDirections: stopInfo.directions,
              isSameStop: stopInfo.isSameStop,
              isCorridorSister,
              bufferMins,
              isFeasible,
              campusArrival: route.campusArrival,
              campusArrivalEta: route.campusArrival,
              campusArrivalMins,
              arrivesBeforeLab,
              minutesBeforeLab,
              score,
              isCurrentMissedRoute: route.routeId === missedRouteId
            });
          }
        }
      });
    });

    // Step 3: Sort candidates by feasibility, lab cutoff, corridor sister route, walking proximity, and campus cushion
    candidates.sort((a, b) => {
      // 1. Feasible first (student can actually catch it)
      if (a.isFeasible !== b.isFeasible) return a.isFeasible ? -1 : 1;
      // 2. Arrives before lab cutoff first (<= 08:30 AM)
      if (a.arrivesBeforeLab !== b.arrivesBeforeLab) return a.arrivesBeforeLab ? -1 : 1;

      // 3. Corridor sister route preference (stay on same corridor!)
      if (a.isCorridorSister !== b.isCorridorSister) return a.isCorridorSister ? -1 : 1;

      // 4. Closer walking distance preferred (walking 320m vs 630m)
      if (Math.abs(a.walkingDistanceM - b.walkingDistanceM) >= 150) {
        return a.walkingDistanceM - b.walkingDistanceM;
      }

      // 5. Earlier campus arrival is beneficial
      if (Math.abs(a.campusArrivalMins - b.campusArrivalMins) >= 5) {
        return a.campusArrivalMins - b.campusArrivalMins;
      }

      // 6. Score desc
      if (b.score !== a.score) return b.score - a.score;
      // 7. Moderate buffer (3-8 mins) preferred
      return Math.abs(a.bufferMins - 5) - Math.abs(b.bufferMins - 5);
    });

    // Step 4: Pick primary recommendation and fallbacks
    const primary = candidates.find((c) => c.isFeasible && (!c.isCurrentMissedRoute || c.bufferMins >= 2)) || candidates[0];
    const fallbacks = candidates.filter((c) => c !== primary).slice(0, 3);

    // Step 5: Generate AI Copilot Turn-by-Turn Directives & Rationale
    let copilotRationale = "";
    let stepDirectives = [];

    if (primary) {
      const bufferStatusText =
        primary.bufferMins >= 4
          ? `generous ${primary.bufferMins}-minute safety buffer`
          : primary.bufferMins >= 1
          ? `tight ${primary.bufferMins}-minute margin (walk swiftly)`
          : `immediate arrival (jog required)`;

      const campusStatusText = primary.arrivesBeforeLab
        ? `reach SRM AP Neerukonda gate at ${primary.campusArrival}, safely ${primary.minutesBeforeLab} mins before your ${studentProfile ? studentProfile.classTime : "08:30 AM"} Lab cutoff`
        : `reach campus at ${primary.campusArrival} (after 08:30 AM, immediate advisor notification advised)`;

      if (primary.isSameStop) {
        copilotRationale = `Gemini Copilot detected Route ${primary.routeId} arrives at your current stop (${primary.targetStopName}) at ${primary.busScheduledTime}. You do not need to walk anywhere. Stay at the shelter; you have a ${bufferStatusText} and will ${campusStatusText}.`;

        stepDirectives = [
          {
            stepNumber: 1,
            title: `Hold Position at ${primary.targetStopName}`,
            description: `Do not wander away. Remain at the shelter near ${primary.targetLandmark}.`,
            icon: "map-pin",
            badge: "0m walk"
          },
          {
            stepNumber: 2,
            title: `Watch for Bus #${primary.busNumber} (${primary.routeId})`,
            description: `Driver: ${primary.driverName}. Arriving at ${primary.busScheduledTime} (+${primary.bufferMins}m buffer).`,
            icon: "bus",
            badge: primary.busScheduledTime
          },
          {
            stepNumber: 3,
            title: "Board and Transit to Neerukonda Campus",
            description: `Direct highway transit. Expected campus gate arrival at ${primary.campusArrival}.`,
            icon: "flag",
            badge: primary.campusArrival
          }
        ];
      } else if (primary.isCorridorSister) {
        copilotRationale = `Corridor Sister Bus Intercept: Route ${primary.routeId} (Bus #${primary.busNumber}, Driver ${primary.driverName}) is the official corridor companion running 15 minutes behind your missed Route ${missedRouteId}. Walk ${primary.walkingDistanceM}m (${primary.walkingTimeMin} mins) to ${primary.targetStopName} where Route ${primary.routeId} arrives at ${primary.busScheduledTime} (giving you a comfortable ${primary.bufferMins}-minute buffer). You will reach SRM AP campus gate at ${primary.campusArrival}, safely ${primary.minutesBeforeLab} mins ahead of your ${studentProfile ? studentProfile.classTime : "08:30 AM"} Lab cutoff!`;

        stepDirectives = [
          {
            stepNumber: 1,
            title: `Walk to ${primary.targetStopName}`,
            description: primary.walkingDirections,
            icon: "footprints",
            badge: `${primary.walkingDistanceM}m • ${primary.walkingTimeMin}m walk`
          },
          {
            stepNumber: 2,
            title: `Board Route ${primary.routeId} (${primary.busNumber})`,
            description: `Driver: ${primary.driverName} (${primary.driverPhone}). Arrives at ${primary.busScheduledTime} (+${primary.bufferMins}m buffer).`,
            icon: "bus",
            badge: primary.busScheduledTime
          },
          {
            stepNumber: 3,
            title: "Direct Highway Transit to SRM AP",
            description: `Estimated campus gate arrival at ${primary.campusArrival} (Safely before ${studentProfile ? studentProfile.classTime : "08:30 AM"} Lab cutoff).`,
            icon: "flag",
            badge: primary.campusArrival
          }
        ];
      } else {
        copilotRationale = `Gemini Copilot calculated an optimal walking intercept: Route ${primary.routeId} will arrive at ${primary.targetStopName} at ${primary.busScheduledTime}. Walking ${primary.walkingDistanceM}m takes ${primary.walkingTimeMin} mins at 80m/min, leaving you with a ${bufferStatusText}. You will ${campusStatusText}.`;

        stepDirectives = [
          {
            stepNumber: 1,
            title: `Start Walk toward ${primary.targetStopName}`,
            description: primary.walkingDirections,
            icon: "footprints",
            badge: `${primary.walkingDistanceM}m • ~${primary.walkingTimeMin} min`
          },
          {
            stepNumber: 2,
            title: `Reach Shelter at ${primary.targetStopName}`,
            description: `Landmark: ${primary.targetLandmark}. Target arrival: ${this.minutesToTime(missedMins + primary.walkingTimeMin)}.`,
            icon: "clock",
            badge: `Safety Buffer: +${primary.bufferMins}m`
          },
          {
            stepNumber: 3,
            title: `Board Bus ${primary.routeId} (#${primary.busNumber})`,
            description: `Scheduled pickup: ${primary.busScheduledTime}. Driver: ${primary.driverName} (${primary.driverPhone}).`,
            icon: "bus",
            badge: primary.busScheduledTime
          },
          {
            stepNumber: 4,
            title: "Arrive at SRM AP Campus Main Gate",
            description: `Arrives at ${primary.campusArrival} (${primary.minutesBeforeLab} mins ahead of lab debarment). Proceed to ${studentProfile ? studentProfile.classLocation : "Classroom"}.`,
            icon: "check-circle",
            badge: primary.campusArrival
          }
        ];
      }
    } else {
      copilotRationale =
        "No scheduled university buses found within safe walking intercept radius. Gemini Copilot has engaged the Emergency Campus Auto Pool and transit desk dispatch.";
    }

    // Step 6: Identify matching Emergency Shared Auto Pool
    const matchingPool = this.findNearestSharedPool(currentStop.zone, currentStop.corridor);

    return {
      timestamp: new Date().toISOString(),
      missedTime: missedTimeStr,
      missedMins,
      currentStop,
      hasFeasibleBus: !!primary && primary.isFeasible,
      primary,
      fallbacks,
      totalRoutesScanned: this.data.routes.length,
      totalAdjacentStopsScanned: reachableStops.length,
      copilotRationale,
      stepDirectives,
      emergencyPool: matchingPool
    };
  }

  /**
   * Find nearest shared campus transit pool / shuttle
   */
  findNearestSharedPool(zone, corridor) {
    const pools = this.data.sharedTransitPools;
    if (!pools || pools.length === 0) return null;

    if (zone && zone.toLowerCase().includes("guntur")) {
      return pools.find((p) => p.id === "POOL_GNT_CHUTTUGUNTA") || pools[0];
    } else if (zone && zone.toLowerCase().includes("vijayawada")) {
      return pools.find((p) => p.id === "POOL_BZA_BENZ_CIRCLE") || pools[1];
    } else if (zone && zone.toLowerCase().includes("tenali")) {
      return pools.find((p) => p.id === "POOL_TNL_VADLAMUDI") || pools[2];
    }
    return pools[0];
  }

  /**
   * Calculate real-time interpolated GPS telemetry for any bus route
   */
  getBusLiveTelemetry(route, timeStr) {
    if (!route || !route.stops || route.stops.length === 0) return null;

    const nowMins = this.timeToMinutes(timeStr);
    const firstStop = route.stops[0];
    const lastStop = route.stops[route.stops.length - 1];

    const startMins = firstStop.minutesFromMidnight || this.timeToMinutes(firstStop.time);
    const lastStopMins = lastStop.minutesFromMidnight || this.timeToMinutes(lastStop.time);
    const campusArrivalMins = route.campusArrivalMinutes || this.timeToMinutes(route.campusArrival);

    let status = "Scheduled";
    let speedKmh = 0;
    let currentLocation = firstStop.stopName;
    let nextStop = firstStop.stopName;
    let nextStopEta = firstStop.time;
    let progressPct = 0;
    let distanceToCampusKm = Math.max(1, Math.round((campusArrivalMins - nowMins) * 0.75));

    if (nowMins < startMins) {
      status = `At Origin Depot • Departs in ${startMins - nowMins} mins`;
      speedKmh = 0;
      currentLocation = firstStop.stopName;
      nextStop = firstStop.stopName;
      nextStopEta = firstStop.time;
      progressPct = 0;
    } else if (nowMins >= campusArrivalMins) {
      status = `Arrived at SRM AP Neerukonda Campus Gate`;
      speedKmh = 0;
      currentLocation = "SRM AP Campus Main Gate";
      nextStop = "Campus Parking Bay";
      nextStopEta = route.campusArrival;
      progressPct = 100;
      distanceToCampusKm = 0;
    } else if (nowMins >= lastStopMins) {
      const highwayProgress = (nowMins - lastStopMins) / Math.max(1, campusArrivalMins - lastStopMins);
      progressPct = Math.round(75 + highwayProgress * 25);
      speedKmh = 48;
      status = `Highway Express Transit to Neerukonda Campus`;
      currentLocation = `Amaravati Highway Corridor (En Route)`;
      nextStop = `SRM AP Main Gate`;
      nextStopEta = route.campusArrival;
    } else {
      for (let i = 0; i < route.stops.length - 1; i++) {
        const sCur = route.stops[i];
        const sNext = route.stops[i + 1];
        const tCur = sCur.minutesFromMidnight || this.timeToMinutes(sCur.time);
        const tNext = sNext.minutesFromMidnight || this.timeToMinutes(sNext.time);

        if (nowMins >= tCur && nowMins <= tNext) {
          progressPct = Math.round(((nowMins - startMins) / Math.max(1, campusArrivalMins - startMins)) * 100);
          speedKmh = Math.round(32 + Math.sin(nowMins) * 8);

          if (nowMins === tCur) {
            status = `Boarding Students at ${sCur.stopName}`;
            speedKmh = 0;
          } else {
            status = `Moving between ${sCur.stopName} and ${sNext.stopName}`;
          }
          currentLocation = sCur.stopName;
          nextStop = sNext.stopName;
          nextStopEta = sNext.time;
          break;
        }
      }
    }

    return {
      routeId: route.routeId,
      routeName: route.routeName,
      busNumber: route.busNumber,
      driverName: route.driverName,
      driverPhone: route.driverPhone,
      city: route.city,
      capacity: route.capacity || 55,
      status,
      speedKmh,
      currentLocation,
      nextStop,
      nextStopEta,
      progressPct: Math.min(100, Math.max(0, progressPct)),
      distanceToCampusKm,
      campusArrival: route.campusArrival,
      campusArrivalMins
    };
  }

  /**
   * Retrieve live telemetry for all university fleet buses
   */
  getAllBusesTelemetry(timeStr, corridor = "All", query = "") {
    const q = query.trim().toLowerCase();
    return this.data.routes
      .filter((r) => {
        if (corridor === "Guntur" && !r.routeId.startsWith("G-")) return false;
        if (corridor === "Vijayawada" && !r.routeId.startsWith("V-")) return false;
        if (corridor === "Tenali" && !r.routeId.startsWith("TN-")) return false;
        if (q) {
          const matchId = r.routeId.toLowerCase().includes(q);
          const matchBus = r.busNumber.toLowerCase().includes(q);
          const matchDriver = r.driverName.toLowerCase().includes(q);
          const matchStops = r.stops.some((s) => s.stopName && s.stopName.toLowerCase().includes(q));
          return matchId || matchBus || matchDriver || matchStops;
        }
        return true;
      })
      .map((r) => this.getBusLiveTelemetry(r, timeStr));
  }
}

(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.TransitRecoveryEngine = TransitRecoveryEngine;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TransitRecoveryEngine;
  }
})();
