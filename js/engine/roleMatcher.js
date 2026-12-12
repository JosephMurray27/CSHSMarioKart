window.CSHS = window.CSHS || {};

(function () {
  const ROLE_DEFS = {
    runner: {
      id: 'runner',
      title: 'Lead Sprinter',
      shortTitle: 'Sprinter',
      badgeColor: '#00d2d3',
      targetPos: 'P1–P2',
      summary: 'Break away immediately, cap 10 coins first, and defend the point lead.'
    },
    support: {
      id: 'support',
      title: 'Wing Support / Blocker',
      shortTitle: 'Support',
      badgeColor: '#38bdf8',
      targetPos: 'P2–P4',
      summary: 'Shield the Lead Sprinter from opposing red shells, hold rear defense, and punish chasers.'
    },
    drafter: {
      id: 'drafter',
      title: 'Slipstream Drafter',
      shortTitle: 'Drafter',
      badgeColor: '#f59e0b',
      targetPos: 'P4–P6 → Top 3',
      summary: 'Ride early slipstreams and mini-turbo chains out of mid-pack into top placements.'
    },
    shroomer: {
      id: 'shroomer',
      title: 'Shroom Cut Flex',
      shortTitle: 'Shroomer',
      badgeColor: '#10b981',
      targetPos: 'P4–P6 → Top 2',
      summary: 'Grab an early Mushroom or Triple Shroom to hit the track’s high-value shortcut and surge.'
    },
    bagger: {
      id: 'bagger',
      title: 'Designated Bagger',
      shortTitle: 'Bagger',
      badgeColor: '#a855f7',
      targetPos: 'P7–P8 → Lap 3 Surge',
      summary: 'Drop back safely on Lap 1 to hit 10 coins and farm Shock / Bill / Star for a Lap 3 sweep.'
    }
  };

  const WEAKNESS_DEFS = [
    { id: 'hardCuts', label: 'Struggles with tight gap / off-road cuts' },
    { id: 'tiltsInPack', label: 'Gets bumped / slowed in heavy pack chaos' },
    { id: 'slowCoins', label: 'Slow getting 10 coins on Lap 1' },
    { id: 'newToBills', label: 'Still learning Bullet Bill extension spots' }
  ];

  const STRENGTH_DEFS = [
    { id: 'speed', label: 'Clean Lines & Pace', short: 'Speed' },
    { id: 'drift', label: 'Drifting & Slipstreams', short: 'Drift' },
    { id: 'itemIQ', label: 'Item Timing & Bagging IQ', short: 'Items' },
    { id: 'composure', label: 'Pack Defense & Chaos', short: 'Defense' }
  ];

  /**
   * Computes a deterministic fit score for a player profile in a given role on a track.
   */
  function scoreRoleFit(profile, track, roleId) {
    const s = profile.strengths || { speed: 3, drift: 3, itemIQ: 3, composure: 3 };
    const w = new Set(profile.weaknesses || []);
    const bagScore = track.baggingScore; // 1..10

    let score = 0;

    if (roleId === 'runner') {
      score = s.speed * 3.0 + s.drift * 1.6 + s.composure * 1.4;
      if (track.strategy === 'sprinter') score += 6;
      if (bagScore <= 3) score += 4;
      if (bagScore >= 8) score -= 2; // Still need at least 1 runner, but tougher
      if (w.has('tiltsInPack')) score += 2.5; // Frontrunning avoids mid-pack chaos!
      if (w.has('slowCoins')) score -= 2.5;
      if (track.difficulty === 'High' && s.speed >= 4) score += 2.5;
    } else if (roleId === 'support') {
      score = s.composure * 2.8 + s.speed * 1.8 + s.itemIQ * 1.4;
      if (bagScore <= 5) score += 3;
      if (w.has('tiltsInPack')) score -= 3.5;
      if (w.has('hardCuts')) score += 1.5; // Safe clean support lines
    } else if (roleId === 'drafter') {
      score = s.drift * 2.8 + s.composure * 1.8 + s.speed * 1.5;
      if (track.strategy === 'drafter' || track.secondary === 'drafter') score += 6.5;
      if (w.has('tiltsInPack')) score -= 2.5;
      if (w.has('slowCoins')) score += 1.0;
    } else if (roleId === 'shroomer') {
      score = s.itemIQ * 2.2 + s.drift * 2.0 + s.speed * 1.8;
      if (track.strategy === 'shroomer' || track.secondary === 'shroomer') score += 6.5;
      if (w.has('hardCuts')) score -= 5.0; // Shroomers rely on hitting shortcuts cleanly
      if (w.has('slowCoins')) score += 1.5;
    } else if (roleId === 'bagger') {
      score = s.itemIQ * 3.4 + s.composure * 1.5 + s.drift * 0.9;
      if (bagScore >= 6) score += 7.5;
      else if (bagScore >= 5) score += 4.0;
      else if (bagScore >= 4) score += 0.5;
      else score -= 12; // Anti-bagger maps strongly discourage bagging!

      if (w.has('newToBills')) score -= 4.0;
      if (w.has('slowCoins')) score += 2.0; // Bagging makes 10 coins easy in the back!
      if (w.has('tiltsInPack')) score += 1.5; // Dropping behind pack avoids mid-pack bumping
    }

    return score;
  }

  /**
   * Returns the recommended role slots (4 slots) for a given track in 4v4 PlayVS.
   */
  function getTrackFormationSlots(track) {
    const b = track.baggingScore;
    if (b >= 6) {
      return ['runner', 'support', 'shroomer', 'bagger'];
    }
    if (b >= 4) {
      if (track.strategy === 'drafter') return ['runner', 'support', 'drafter', 'shroomer'];
      return ['runner', 'support', 'shroomer', 'shroomer'];
    }
    if (b >= 3) {
      if (track.strategy === 'drafter' || track.secondary === 'drafter') {
        return ['runner', 'runner', 'support', 'drafter'];
      }
      return ['runner', 'runner', 'support', 'shroomer'];
    }
    // Pure Sprinter / Anti-Bagger (1-2)
    if (track.secondary === 'drafter') {
      return ['runner', 'runner', 'support', 'drafter'];
    }
    return ['runner', 'runner', 'support', 'support'];
  }

  /**
   * Recommends the single best role for one player on a specific track.
   */
  function recommendPlayerRole(profile, track) {
    const allowedRoles = getTrackFormationSlots(track);
    const uniqueRoles = Array.from(new Set(allowedRoles));
    // Also always consider shroomer/drafter if track supports it
    const candidates = uniqueRoles.map((roleId) => ({
      roleId,
      score: scoreRoleFit(profile, track, roleId)
    }));

    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    const roleDef = ROLE_DEFS[best.roleId];
    const tipKey = best.roleId === 'shroomer' ? 'bagger' : best.roleId;
    const trackSpecificTip = (track.roleTips && track.roleTips[tipKey]) || roleDef.summary;

    const w = new Set(profile.weaknesses || []);
    const s = profile.strengths || { speed: 3, drift: 3, itemIQ: 3, composure: 3 };

    const checklist = [trackSpecificTip];
    const reasons = [];

    if (best.roleId === 'runner') {
      reasons.push(`Your pace (${s.speed}/5) makes you ideal to escape the Lap 1 pack on ${track.name}.`);
      checklist.push('Hit 10 coins cleanly on Lap 1, then hold any banana or green shell behind your kart.');
      if (w.has('tiltsInPack')) {
        checklist.push('Use your start boost cleanly to break out of mid-pack bumps immediately.');
      }
      if (w.has('slowCoins')) {
        checklist.push('Prioritize the widest coin line on Lap 1 over tight risky turns.');
      }
    } else if (best.roleId === 'support') {
      reasons.push(`Your composure (${s.composure}/5) helps lock down P2–P4 and protect CSHS’s lead Sprinter.`);
      checklist.push('Never fire red shells forward if a teammate is right ahead—trail defense instead.');
      checklist.push(`Shortcut focus: ${track.shortcut}`);
    } else if (best.roleId === 'drafter') {
      reasons.push(`Your drift & line rhythm (${s.drift}/5) fits ${track.name}’s slipstream sections.`);
      checklist.push('Tuck directly behind opponents on long opening straights for early draft speed.');
      checklist.push('Once inside Top 3, switch to defensive holding.');
    } else if (best.roleId === 'shroomer') {
      reasons.push(`Your item/drift mix lets you leverage ${track.name}’s key shortcut without deep bagging.`);
      checklist.push(`Primary cut: ${track.shortcut}`);
      if (w.has('hardCuts')) {
        checklist.push('Play safe: take the inside grass line only with a Mushroom—skip risky shroomless hops.');
      }
    } else if (best.roleId === 'bagger') {
      reasons.push(`${track.name} rates ${track.baggingScore}/10 for bagging, matching your Item IQ (${s.itemIQ}/5).`);
      checklist.push('Slow slightly before Box Set 1 or 2 to guarantee 10 coins and roll Stars, Bills, or Shock.');
      checklist.push(`Extension / Shock tip: ${track.bulletShock}`);
      if (w.has('newToBills')) {
        checklist.push('Rule of thumb: pop Bullet Bill 6–7s BEFORE tight curves or chomps, never on straightaways.');
      }
    }

    let warning = null;
    if (track.baggingScore <= 2 && s.itemIQ >= 4 && s.speed <= 2) {
      warning = `Anti-Bagger Alert: ${track.name} has ${track.baggingScore}/10 bagging value. Do NOT drop back—stay tight and defend P3–P5!`;
    } else if (track.baggingScore >= 8 && best.roleId === 'runner') {
      warning = `High-Risk Lead: On ${track.name}, opposing baggers will storm Lap 3. Save a Super Horn or Star if holding P1!`;
    }

    return {
      roleId: best.roleId,
      role: roleDef,
      reasons,
      checklist,
      warning,
      fitScore: Math.round(best.score),
      alternatives: candidates.slice(1).map((c) => ({
        role: ROLE_DEFS[c.roleId],
        score: Math.round(c.score)
      }))
    };
  }

  /**
   * Optimally assigns 4 roster players to the 4 formation slots for a track (all 24 permutations).
   */
  function assignSquadRoles(players, track) {
    if (!players || players.length === 0) return [];
    const slots = getTrackFormationSlots(track);
    const active = players.slice(0, 4);

    // Pad if fewer than 4
    if (active.length < 4) {
      return active.map((p, idx) => {
        const rec = recommendPlayerRole(p, track);
        return { player: p, roleId: rec.roleId, role: rec.role, checklist: rec.checklist, reason: rec.reasons[0] };
      });
    }

    const perms = [
      [0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1],
      [1,0,2,3],[1,0,3,2],[1,2,0,3],[1,2,3,0],[1,3,0,2],[1,3,2,0],
      [2,0,1,3],[2,0,3,1],[2,1,0,3],[2,1,3,0],[2,3,0,1],[2,3,1,0],
      [3,0,1,2],[3,0,2,1],[3,1,0,2],[3,1,2,0],[3,2,0,1],[3,2,1,0]
    ];

    let bestPerm = perms[0];
    let bestTotal = -Infinity;

    for (const perm of perms) {
      let total = 0;
      for (let i = 0; i < 4; i++) {
        total += scoreRoleFit(active[i], track, slots[perm[i]]);
      }
      if (total > bestTotal) {
        bestTotal = total;
        bestPerm = perm;
      }
    }

    return active.map((player, i) => {
      const roleId = slots[bestPerm[i]];
      const role = ROLE_DEFS[roleId];
      const tipKey = roleId === 'shroomer' ? 'bagger' : roleId;
      const trackTip = (track.roleTips && track.roleTips[tipKey]) || role.summary;
      return {
        player,
        roleId,
        role,
        trackTip,
        fitScore: Math.round(scoreRoleFit(player, track, roleId))
      };
    });
  }

  window.CSHS.RoleEngine = {
    ROLE_DEFS,
    WEAKNESS_DEFS,
    STRENGTH_DEFS,
    getTrackFormationSlots,
    recommendPlayerRole,
    assignSquadRoles
  };
})();
