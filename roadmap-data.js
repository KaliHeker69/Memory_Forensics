// Interactive Roadmap Data for Black-box Memory Forensics
const forensicsRoadmap = {
    nodes: [
        {
            id: 'start',
            type: 'start',
            title: 'Start Analysis',
            description: 'Begin black-box memory forensics investigation',
            position: { x: 400, y: 50 },
            nextNodes: ['imageinfo']
        },
        {
            id: 'imageinfo',
            type: 'process',
            title: 'imageinfo',
            description: 'Identify OS profile and basic system information',
            commands: {
                vol2: 'volatility -f memory.dmp imageinfo',
                vol3: 'vol -f memory.dmp windows.info'
            },
            position: { x: 400, y: 120 },
            nextNodes: ['profile_found']
        },
        {
            id: 'profile_found',
            type: 'decision',
            title: 'Profile Found?',
            description: 'Was the OS profile successfully identified?',
            position: { x: 400, y: 200 },
            branches: {
                yes: ['pslist'],
                no: ['kdbgscan']
            }
        },
        {
            id: 'kdbgscan',
            type: 'process',
            title: 'kdbgscan',
            description: 'Search for KDBG structure to identify profile',
            commands: {
                vol2: 'volatility -f memory.dmp kdbgscan',
                vol3: 'vol -f memory.dmp windows.info'
            },
            position: { x: 150, y: 280 },
            nextNodes: ['profile_found2']
        },
        {
            id: 'profile_found2',
            type: 'decision',
            title: 'Profile Found?',
            description: 'Was the profile identified after KDBG scan?',
            position: { x: 150, y: 360 },
            branches: {
                yes: ['hivescan'],
                no: ['end_analysis']
            }
        },
        {
            id: 'hivescan',
            type: 'process',
            title: 'hivescan',
            description: 'Search for registry hives in memory',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE hivescan',
                vol3: 'vol -f memory.dmp windows.registry.hivelist'
            },
            position: { x: 150, y: 440 },
            nextNodes: ['profile_found3']
        },
        {
            id: 'profile_found3',
            type: 'decision',
            title: 'Profile Found?',
            description: 'Was the profile determined from registry analysis?',
            position: { x: 150, y: 520 },
            branches: {
                yes: ['pslist'],
                no: ['end_analysis']
            }
        },
        {
            id: 'pslist',
            type: 'process',
            title: 'pslist',
            description: 'List running processes',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE pslist',
                vol3: 'vol -f memory.dmp windows.pslist'
            },
            position: { x: 600, y: 280 },
            nextNodes: ['process_found']
        },
        {
            id: 'process_found',
            type: 'decision',
            title: 'Process Found?',
            description: 'Were suspicious or relevant processes identified?',
            position: { x: 600, y: 360 },
            branches: {
                yes: ['extract_process_information'],
                no: ['psscan']
            }
        },
        {
            id: 'psscan',
            type: 'process',
            title: 'psscan',
            description: 'Scan for hidden/terminated processes',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE psscan',
                vol3: 'vol -f memory.dmp windows.psscan'
            },
            position: { x: 750, y: 440 },
            nextNodes: ['process_found2']
        },
        {
            id: 'process_found2',
            type: 'decision',
            title: 'Process Found?',
            description: 'Were additional processes found through scanning?',
            position: { x: 750, y: 520 },
            branches: {
                yes: ['extract_process_information'],
                no: ['end_analysis']
            }
        },
        {
            id: 'extract_process_information',
            type: 'process',
            title: 'Extract Process Information',
            description: 'Gather detailed information about suspicious processes',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE cmdline dlllist handles',
                vol3: 'vol -f memory.dmp windows.cmdline windows.dlllist windows.handles'
            },
            position: { x: 600, y: 600 },
            nextNodes: ['malware_found']
        },
        {
            id: 'malware_found',
            type: 'decision',
            title: 'Malware Found?',
            description: 'Evidence of malicious activity detected?',
            position: { x: 600, y: 680 },
            branches: {
                yes: ['collect_malware_information'],
                no: ['network_connections']
            }
        },
        {
            id: 'collect_malware_information',
            type: 'process',
            title: 'Collect Malware Information',
            description: 'Extract malware artifacts and IOCs',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE malfind yarascan',
                vol3: 'vol -f memory.dmp windows.malfind windows.vadyarascan'
            },
            position: { x: 450, y: 760 },
            nextNodes: ['network_connections']
        },
        {
            id: 'network_connections',
            type: 'process',
            title: 'Network Connections',
            description: 'Analyze network activity and connections',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE netscan',
                vol3: 'vol -f memory.dmp windows.netscan'
            },
            position: { x: 600, y: 840 },
            nextNodes: ['anomaly_found']
        },
        {
            id: 'anomaly_found',
            type: 'decision',
            title: 'Anomaly Found?',
            description: 'Suspicious network activity detected?',
            position: { x: 600, y: 920 },
            branches: {
                yes: ['network_connections_investigation'],
                no: ['registry_analysis']
            }
        },
        {
            id: 'network_connections_investigation',
            type: 'process',
            title: 'Network Connections Investigation',
            description: 'Deep dive into suspicious network connections',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE connscan sockets',
                vol3: 'vol -f memory.dmp windows.netstat'
            },
            position: { x: 750, y: 1000 },
            nextNodes: ['registry_analysis']
        },
        {
            id: 'registry_analysis',
            type: 'process',
            title: 'Registry Analysis',
            description: 'Examine registry for persistence and configuration',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE hivelist printkey',
                vol3: 'vol -f memory.dmp windows.registry.hivelist windows.registry.printkey'
            },
            position: { x: 600, y: 1080 },
            nextNodes: ['anomaly_found2']
        },
        {
            id: 'anomaly_found2',
            type: 'decision',
            title: 'Anomaly Found?',
            description: 'Suspicious registry entries discovered?',
            position: { x: 600, y: 1160 },
            branches: {
                yes: ['investigation_results'],
                no: ['file_analysis']
            }
        },
        {
            id: 'file_analysis',
            type: 'process',
            title: 'File Analysis',
            description: 'Analyze file system artifacts',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE filescan mftparser',
                vol3: 'vol -f memory.dmp windows.filescan'
            },
            position: { x: 450, y: 1240 },
            nextNodes: ['anomaly_found3']
        },
        {
            id: 'anomaly_found3',
            type: 'decision',
            title: 'Anomaly Found?',
            description: 'Suspicious file activity detected?',
            position: { x: 450, y: 1320 },
            branches: {
                yes: ['investigation_results'],
                no: ['timeline_analysis']
            }
        },
        {
            id: 'timeline_analysis',
            type: 'process',
            title: 'Timeline Analysis',
            description: 'Create timeline of system activity',
            commands: {
                vol2: 'volatility -f memory.dmp --profile=PROFILE timeliner',
                vol3: 'vol -f memory.dmp timeliner'
            },
            position: { x: 300, y: 1400 },
            nextNodes: ['investigation_results']
        },
        {
            id: 'investigation_results',
            type: 'process',
            title: 'Investigation Results',
            description: 'Compile and document findings',
            position: { x: 600, y: 1400 },
            nextNodes: ['anomaly_found4']
        },
        {
            id: 'anomaly_found4',
            type: 'decision',
            title: 'Anomaly Found?',
            description: 'Were significant anomalies discovered?',
            position: { x: 600, y: 1480 },
            branches: {
                yes: ['report_incident'],
                no: ['report_clean']
            }
        },
        {
            id: 'report_incident',
            type: 'result',
            title: 'Report Incident',
            description: 'Document security incident with evidence',
            position: { x: 500, y: 1560 }
        },
        {
            id: 'report_clean',
            type: 'result',
            title: 'Report Clean',
            description: 'System appears clean - document findings',
            position: { x: 700, y: 1560 }
        },
        {
            id: 'end_analysis',
            type: 'end',
            title: 'End Analysis',
            description: 'Analysis cannot proceed - document limitations',
            position: { x: 150, y: 1560 }
        }
    ],
    
    // Analysis tips for each step
    analysisTips: {
        imageinfo: [
            'Look for consistent OS version and service pack information',
            'Note the suggested profile for use in subsequent commands',
            'Check for any anomalies in system metadata'
        ],
        kdbgscan: [
            'Try multiple suggested profiles if imageinfo fails',
            'Look for KDBG structures that indicate the correct profile',
            'Note any discrepancies between different KDBG entries'
        ],
        pslist: [
            'Look for processes with unusual names or locations',
            'Check for processes without parent processes',
            'Note any processes with suspicious timestamps'
        ],
        psscan: [
            'Compare with pslist output to find hidden processes',
            'Look for recently terminated suspicious processes',
            'Check for processes that were running at time of incident'
        ],
        extract_process_information: [
            'Focus on suspicious processes identified earlier',
            'Check command line arguments for encoded content',
            'Look for unusual DLL loads or injection signs'
        ],
        collect_malware_information: [
            'Use updated YARA rules for latest malware families',
            'Look for code injection and process hollowing',
            'Extract suspicious executables for further analysis'
        ],
        network_connections: [
            'Correlate connections with suspicious processes',
            'Look for connections to known malicious IPs/domains',
            'Check for unusual ports or protocols'
        ],
        registry_analysis: [
            'Focus on autostart locations and services',
            'Look for recently modified registry keys',
            'Check user profile information for anomalies'
        ],
        file_analysis: [
            'Look for recently created/modified files',
            'Check for files in unusual locations',
            'Analyze file timestamps for signs of timestomping'
        ]
    },

    // IOC categories for structured input
    iocCategories: {
        'file': {
            name: 'File Indicators',
            fields: ['File Path', 'File Hash (MD5/SHA1/SHA256)', 'File Size', 'Creation Time', 'Modification Time'],
            icon: 'fas fa-file'
        },
        'process': {
            name: 'Process Indicators',
            fields: ['Process Name', 'PID', 'PPID', 'Command Line', 'Start Time', 'User Account'],
            icon: 'fas fa-tasks'
        },
        'network': {
            name: 'Network Indicators',
            fields: ['IP Address', 'Domain/URL', 'Port', 'Protocol', 'Connection State', 'Process'],
            icon: 'fas fa-network-wired'
        },
        'registry': {
            name: 'Registry Indicators',
            fields: ['Registry Key', 'Value Name', 'Value Data', 'Last Modified', 'Hive'],
            icon: 'fas fa-database'
        },
        'memory': {
            name: 'Memory Indicators',
            fields: ['Memory Address', 'Size', 'Protection', 'Type', 'Content Description'],
            icon: 'fas fa-memory'
        },
        'user': {
            name: 'User Activity',
            fields: ['Username', 'Login Time', 'Activity Type', 'Resource Accessed'],
            icon: 'fas fa-user'
        },
        'malware': {
            name: 'Malware Indicators',
            fields: ['Malware Family', 'Signature Match', 'Behavior', 'C2 Server', 'Persistence Method'],
            icon: 'fas fa-virus'
        },
        'other': {
            name: 'Other Indicators',
            fields: ['Indicator Type', 'Value', 'Context', 'Significance'],
            icon: 'fas fa-exclamation-triangle'
        }
    }
};
