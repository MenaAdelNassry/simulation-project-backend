/**

* Simulation Engine - Core Logic
* Parallel Server System (Dr. Mina & Dr. Younan)

*/

// 1. The Lookup function (the engine that converts random numbers into values)
const lookup = (randomDigit, table) => {
    const row = [...table].reverse().find(r => randomDigit >= r.from);
    return row ? row.value : table[0].value;
};

const runSimulation = (patientCount, arrivalConfig, serverConfigs) => {
    const results = [];
    
    const serversHistory = serverConfigs.map(() => []);

    for (let i = 1; i <= patientCount; i++) {
        const interarrivalRand = Math.floor(Math.random() * 100) + 1;
        const interarrivalTime = i === 1 ? 0 : lookup(interarrivalRand, arrivalConfig);
        const arrivalClock = i === 1 ? 0 : results[i - 2].arrivalClock + interarrivalTime;

        const serversStatus = serverConfigs.map((server, index) => {
            const history = serversHistory[index];
            return {
                id: index,
                name: server.name,
                freeAt: history.length > 0 ? Math.max(...history) : 0,
                config: server.serviceTable
            };
        });

        let assignedServer = null;
        let startTime = 0;

        const freeServers = serversStatus.filter(s => arrivalClock >= s.freeAt);

        if (freeServers.length > 0) {
            assignedServer = freeServers[0];
            startTime = arrivalClock;
        } else {
            const soonestServer = serversStatus.reduce((prev, curr) => 
                (prev.freeAt <= curr.freeAt) ? prev : curr
            );
            assignedServer = soonestServer;
            startTime = soonestServer.freeAt;
        }

        const serviceRand = Math.floor(Math.random() * 100) + 1;
        const duration = lookup(serviceRand, assignedServer.config);
        const endTime = startTime + duration;
        
        serversHistory[assignedServer.id].push(endTime);

        results.push({
            id: i,
            arrivalClock,
            assignedServer: assignedServer.name,
            startTime,
            duration,
            endTime,
            waitTime: startTime - arrivalClock
        });
    }

    return results;
};

const calculateStats = (results, servers) => {
    if (!results || results.length === 0) return {};

    const patientCount = results.length;
    
    const totalWaitTime = results.reduce((acc, curr) => acc + (curr.waitTime || 0), 0);
    const avgWaitTime = Number((totalWaitTime / patientCount).toFixed(2));
    
    const totalDuration = results.reduce((sum, p) => sum + (p.duration || 0), 0);
    const avgService = Number((totalDuration / patientCount).toFixed(2));
    
    const maxWait = Math.max(...results.map(p => p.waitTime || 0));

    const serverUtilization = {};
    const totalSimulationTime = results[results.length - 1].endTime || 1;

    servers.forEach(server => {
        const serverResults = results.filter(r => r.assignedServer === server.name);
        const totalServiceTime = serverResults.reduce((acc, curr) => acc + (curr.duration || 0), 0);
        
        serverUtilization[server.name] = Number((totalServiceTime / totalSimulationTime).toFixed(2));
    });

    return {
        avgWaitTime,
        avgService,
        maxWait,
        serverUtilization
    };
};

module.exports = { runSimulation, calculateStats };
