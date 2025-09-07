// Comprehensive Volatility commands database
const volatilityCommands = {
  vol2: [
    {
      id: 'imageinfo',
      name: 'imageinfo',
      category: 'system',
      description: 'Identify information about the memory dump',
      syntax: 'vol.py -f "/path/to/file" imageinfo',
      useCase: 'Determine the operating system profile and basic system information from memory dump',
      output: 'System profile, kernel version, hardware architecture, suggested profiles',
      suspicious: [
        'Unusual or custom kernel versions',
        'Modified system times',
        'Unexpected hardware configurations',
        'Multiple possible profiles suggesting manipulation'
      ]
    },
    {
      id: 'kdbgscan',
      name: 'kdbgscan',
      category: 'system',
      description: 'Scan for KDBG (Kernel Debug Block) structures',
      syntax: 'vol.py -f "/path/to/file" kdbgscan',
      useCase: 'Find kernel debugger information when imageinfo fails or for additional validation',
      output: 'KDBG virtual addresses, kernel base addresses, process list head',
      suspicious: [
        'Multiple KDBG structures',
        'Inconsistent kernel base addresses',
        'Missing or corrupted debug information'
      ]
    },
    {
      id: 'pslist',
      name: 'pslist',
      category: 'process',
      description: 'List running processes by walking the doubly-linked list',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> pslist',
      useCase: 'Get list of active processes at time of memory acquisition',
      output: 'Process name, PID, PPID, number of threads, handles, session ID, creation time',
      suspicious: [
        'Processes with suspicious names (e.g., svchost.exe from wrong directory)',
        'Unusual parent-child relationships',
        'Processes running from temporary directories',
        'High number of handles or threads for simple processes',
        'Processes with no command line arguments when expected'
      ]
    },
    {
      id: 'psscan',
      name: 'psscan',
      category: 'process',
      description: 'Scan physical memory for EPROCESS structures',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> psscan',
      useCase: 'Find hidden or terminated processes that may not appear in pslist',
      output: 'Physical offset, process name, PID, PPID, creation time, exit time',
      suspicious: [
        'Processes found in psscan but not in pslist (hidden processes)',
        'Recently terminated suspicious processes',
        'Processes with exit times indicating forced termination',
        'Rootkit processes attempting to hide from standard listing'
      ]
    },
    {
      id: 'pstree',
      name: 'pstree',
      category: 'process',
      description: 'Display processes in tree format showing parent-child relationships',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> pstree',
      useCase: 'Visualize process hierarchy and identify process spawning patterns',
      output: 'Hierarchical process tree with indentation showing relationships',
      suspicious: [
        'Unusual spawning patterns (e.g., explorer.exe spawning system tools)',
        'Processes spawned from unexpected parents',
        'Missing expected child processes',
        'Orphaned processes with suspicious parents'
      ]
    },
    {
      id: 'psxview',
      name: 'psxview',
      category: 'process',
      description: 'Cross-reference process lists to detect hidden processes',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> psxview',
      useCase: 'Compare different methods of process enumeration to find inconsistencies',
      output: 'Process visibility across different enumeration methods (pslist, psscan, thrdproc, etc.)',
      suspicious: [
        'Processes visible in some methods but not others',
        'False indicators suggesting rootkit activity',
        'Inconsistent process information across methods'
      ]
    },
    {
      id: 'cmdline',
      name: 'cmdline',
      category: 'process',
      description: 'Extract command line arguments for processes',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> cmdline',
      useCase: 'Analyze how processes were launched and their parameters',
      output: 'Process name, PID, and full command line with arguments',
      suspicious: [
        'Encoded or obfuscated command line arguments',
        'Suspicious PowerShell or command prompt usage',
        'Processes launched with unusual parameters',
        'Base64 encoded commands',
        'Download commands or network activity parameters'
      ]
    },
    {
      id: 'dlllist',
      name: 'dlllist',
      category: 'process',
      description: 'List DLLs loaded by a process',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> dlllist -p <PID>',
      useCase: 'Analyze loaded modules and potential DLL injection',
      output: 'Base address, size, load count, path, and load time of DLLs',
      suspicious: [
        'DLLs loaded from unusual locations (temp directories, user folders)',
        'Unsigned or suspicious DLLs',
        'DLL injection indicators (unexpected DLLs in system processes)',
        'Missing legitimate system DLLs',
        'Load order anomalies'
      ]
    },
    {
      id: 'handles',
      name: 'handles',
      category: 'process',
      description: 'List open handles for processes',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> handles -p <PID>',
      useCase: 'Identify files, registry keys, and other objects being accessed',
      output: 'Handle value, access permissions, type, and object details',
      suspicious: [
        'Handles to sensitive files or registry keys',
        'Unusual number of handles for a process',
        'Handles to debugging or analysis tools',
        'Network handles in unexpected processes',
        'Handles to other process memory spaces'
      ]
    },
    {
      id: 'procdump',
      name: 'procdump',
      category: 'process',
      description: 'Dump process executable to file',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> procdump -p <PID> --dump-dir="/path/to/dir"',
      useCase: 'Extract process executable for malware analysis',
      output: 'Executable file dumped to specified directory',
      suspicious: [
        'Packed or encrypted executables',
        'Modified legitimate executables',
        'Executables that fail to dump (process hollowing)',
        'Mismatched file headers or signatures'
      ]
    },
    {
      id: 'memdump',
      name: 'memdump',
      category: 'memory',
      description: 'Dump process memory space to file',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> memdump -p <PID> --dump-dir="/path/to/dir"',
      useCase: 'Extract complete process memory for detailed analysis',
      output: 'Memory dump file containing all process memory pages',
      suspicious: [
        'Encrypted or packed memory sections',
        'Shellcode or exploit payloads in memory',
        'Credentials or sensitive data in memory',
        'Injected code or DLLs'
      ]
    },
    {
      id: 'malfind',
      name: 'malfind',
      category: 'malware',
      description: 'Find hidden and injected code',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> malfind',
      useCase: 'Detect code injection, process hollowing, and hidden executable code',
      output: 'Process info, memory region details, protection flags, disassembly of suspicious code',
      suspicious: [
        'Executable code in data sections',
        'Unsigned code regions',
        'Shellcode patterns',
        'Code injection indicators',
        'Process hollowing evidence',
        'Heap spray patterns'
      ]
    },
    {
      id: 'netscan',
      name: 'netscan',
      category: 'network',
      description: 'Scan for network connections and sockets',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> netscan',
      useCase: 'Identify active network connections and listening ports',
      output: 'Local address, foreign address, state, PID, process name, creation time',
      suspicious: [
        'Connections to known malicious IPs or domains',
        'Unusual outbound connections from system processes',
        'Connections on unexpected ports',
        'Multiple connections to the same external host',
        'Connections from processes in temp directories'
      ]
    },
    {
      id: 'netstat',
      name: 'netstat',
      category: 'network',
      description: 'Traverse network structures for connections',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> netstat',
      useCase: 'Alternative method to enumerate network connections',
      output: 'Protocol, local address, foreign address, state, PID',
      suspicious: [
        'Hidden network connections not visible through standard methods',
        'Rootkit network hiding techniques',
        'Inconsistencies between netstat and netscan results'
      ]
    },
    {
      id: 'filescan',
      name: 'filescan',
      category: 'file',
      description: 'Scan for FILE_OBJECT structures',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> filescan',
      useCase: 'Find files that were open or recently accessed',
      output: 'Physical offset, file objects, file names and paths',
      suspicious: [
        'Recently accessed suspicious files',
        'Files in unusual locations',
        'Deleted files still in memory',
        'System files accessed by unexpected processes',
        'Malware dropper locations'
      ]
    },
    {
      id: 'dumpfiles',
      name: 'dumpfiles',
      category: 'file',
      description: 'Extract files from memory',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> dumpfiles --dump-dir="/path/to/dir" -Q <offset>',
      useCase: 'Recover files from memory, including deleted files',
      output: 'Recovered files saved to specified directory',
      suspicious: [
        'Malware samples',
        'Encrypted or packed executables',
        'Configuration files for malware',
        'Recently deleted evidence files'
      ]
    },
    {
      id: 'hivelist',
      name: 'hivelist',
      category: 'registry',
      description: 'List registry hives in memory',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> hivelist',
      useCase: 'Identify loaded registry hives for further analysis',
      output: 'Virtual address, physical offset, and hive names',
      suspicious: [
        'Unexpected registry hives loaded',
        'Missing standard registry hives',
        'Hives loaded from unusual locations'
      ]
    },
    {
      id: 'printkey',
      name: 'printkey',
      category: 'registry',
      description: 'Print registry key and its subkeys',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> printkey -K "Software\\Microsoft\\Windows\\CurrentVersion"',
      useCase: 'Examine specific registry keys for persistence mechanisms or configuration',
      output: 'Registry key contents, subkeys, and values',
      suspicious: [
        'Autorun entries in suspicious locations',
        'Modified system configuration keys',
        'Malware persistence mechanisms',
        'Unusual service configurations',
        'Modified security settings'
      ]
    },
    {
      id: 'hivedump',
      name: 'hivedump',
      category: 'registry',
      description: 'Dump registry hive to file',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> hivedump -o <offset>',
      useCase: 'Extract entire registry hive for offline analysis',
      output: 'Complete registry hive file',
      suspicious: [
        'Corrupted or tampered registry hives',
        'Evidence of registry key deletion or modification',
        'Malware configuration stored in registry'
      ]
    },
    {
      id: 'hashdump',
      name: 'hashdump',
      category: 'system',
      description: 'Extract password hashes from SAM',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> hashdump',
      useCase: 'Recover user password hashes for credential analysis',
      output: 'Username and password hash pairs',
      suspicious: [
        'Unusual user accounts',
        'Modified or cleared password hashes',
        'Evidence of password cracking tools',
        'Suspicious administrative accounts'
      ]
    },
    {
      id: 'lsadump',
      name: 'lsadump',
      category: 'system',
      description: 'Extract LSA secrets',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> lsadump',
      useCase: 'Recover cached credentials and secrets',
      output: 'LSA secrets including cached credentials',
      suspicious: [
        'Cached credentials for suspicious accounts',
        'Evidence of credential harvesting',
        'Modified LSA security policies'
      ]
    },
    {
      id: 'yarascan',
      name: 'yarascan',
      category: 'malware',
      description: 'Scan memory using YARA rules',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> yarascan -y "/path/to/rules.yar"',
      useCase: 'Search for specific malware signatures or patterns in memory',
      output: 'Matching addresses, process context, and hex dumps of matches',
      suspicious: [
        'Known malware signatures',
        'Exploit kit patterns',
        'Shellcode indicators',
        'Cryptographic constants',
        'Suspicious string patterns'
      ]
    },
    {
      id: 'timeliner',
      name: 'timeliner',
      category: 'timeline',
      description: 'Create timeline of system activity',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> timeliner',
      useCase: 'Generate timeline of events for forensic analysis',
      output: 'Chronological timeline of file, process, and network events',
      suspicious: [
        'Rapid succession of file modifications',
        'Process creation patterns indicating automated behavior',
        'Time gaps suggesting system manipulation',
        'Events occurring outside normal business hours'
      ]
    },
    {
      id: 'mftparser',
      name: 'mftparser',
      category: 'file',
      description: 'Parse MFT entries from memory',
      syntax: 'vol.py -f "/path/to/file" --profile <profile> mftparser',
      useCase: 'Analyze NTFS Master File Table entries for file system activity',
      output: 'MFT entry details, file attributes, timestamps',
      suspicious: [
        'Recently deleted files',
        'Timestomped files (modified timestamps)',
        'Files with unusual attributes',
        'Large numbers of small files (potentially malicious)'
      ]
    }
  ],
  vol3: [
    {
      id: 'windows.info',
      name: 'windows.info',
      category: 'system',
      description: 'Display basic information about the Windows memory image',
      syntax: 'vol -f "/path/to/file" windows.info',
      useCase: 'Get system information including OS version, architecture, and kernel details',
      output: 'OS version, architecture, kernel base, KDBG address, boot time',
      suspicious: [
        'Modified kernel information',
        'Unusual boot times',
        'Inconsistent system versioning',
        'Evidence of system time manipulation'
      ]
    },
    {
      id: 'windows.pslist',
      name: 'windows.pslist',
      category: 'process',
      description: 'List active processes',
      syntax: 'vol -f "/path/to/file" windows.pslist',
      useCase: 'Enumerate all active processes in the system',
      output: 'PID, PPID, ImageFileName, Offset, Threads, Handles, SessionId, Wow64, CreateTime, ExitTime',
      suspicious: [
        'Processes with suspicious names or paths',
        'Unexpected parent-child relationships',
        'Processes running from temporary or unusual directories',
        'High privilege processes spawned by low privilege parents',
        'Processes with unusual thread or handle counts'
      ]
    },
    {
      id: 'windows.psscan',
      name: 'windows.psscan',
      category: 'process',
      description: 'Scan physical memory for EPROCESS objects',
      syntax: 'vol -f "/path/to/file" windows.psscan',
      useCase: 'Find hidden or terminated processes not visible in standard process list',
      output: 'PID, PPID, ImageFileName, Offset, Threads, Handles, SessionId, Wow64, CreateTime, ExitTime',
      suspicious: [
        'Processes found only in psscan but not pslist (hidden processes)',
        'Recently terminated suspicious processes',
        'Evidence of process hiding rootkits',
        'Processes with suspicious exit times'
      ]
    },
    {
      id: 'windows.pstree',
      name: 'windows.pstree',
      category: 'process',
      description: 'Display process tree showing parent-child relationships',
      syntax: 'vol -f "/path/to/file" windows.pstree',
      useCase: 'Visualize process hierarchy and spawning patterns',
      output: 'Hierarchical tree showing process relationships with indentation',
      suspicious: [
        'Unusual process spawning patterns',
        'System processes spawned by user processes',
        'Orphaned processes without proper parents',
        'Processes spawned from unexpected locations'
      ]
    },
    {
      id: 'windows.cmdline',
      name: 'windows.cmdline',
      category: 'process',
      description: 'Extract command line arguments for processes',
      syntax: 'vol -f "/path/to/file" windows.cmdline',
      useCase: 'Analyze process execution parameters and arguments',
      output: 'PID, Process, Args (full command line with parameters)',
      suspicious: [
        'PowerShell commands with encoded parameters',
        'Obfuscated or suspicious command line arguments',
        'Download or execution commands',
        'Credential harvesting commands',
        'Process migration or injection commands'
      ]
    },
    {
      id: 'windows.dlllist',
      name: 'windows.dlllist',
      category: 'process',
      description: 'List loaded DLLs for processes',
      syntax: 'vol -f "/path/to/file" windows.dlllist --pid <PID>',
      useCase: 'Analyze loaded modules and detect DLL injection',
      output: 'PID, Process, Base, Size, Name, Path, LoadTime, File output',
      suspicious: [
        'DLLs loaded from unusual directories',
        'Unsigned or suspicious DLLs',
        'DLL injection indicators in system processes',
        'Reflective DLL loading evidence',
        'Missing expected system DLLs'
      ]
    },
    {
      id: 'windows.handles',
      name: 'windows.handles',
      category: 'process',
      description: 'List open handles for processes',
      syntax: 'vol -f "/path/to/file" windows.handles --pid <PID>',
      useCase: 'Identify resources and objects being accessed by processes',
      output: 'PID, Process, Offset, HandleValue, Type, GrantedAccess, Name',
      suspicious: [
        'Handles to sensitive system files',
        'Handles to other process memory',
        'Unusual registry key handles',
        'Network handles in unexpected processes',
        'Handles to debugging or security tools'
      ]
    },
    {
      id: 'windows.malfind',
      name: 'windows.malfind',
      category: 'malware',
      description: 'Find hidden and injected code in process memory',
      syntax: 'vol -f "/path/to/file" windows.malfind',
      useCase: 'Detect code injection, process hollowing, and malicious code',
      output: 'PID, Process, Process Start, Protection, CommitCharge, PrivateMemory, File output, Hexdump Disassembly',
      suspicious: [
        'Executable code in non-executable memory regions',
        'Code injection signatures',
        'Shellcode patterns and syscall usage',
        'Process hollowing indicators',
        'Heap spray patterns',
        'Reflective DLL loading artifacts'
      ]
    },
    {
      id: 'windows.netscan',
      name: 'windows.netscan',
      category: 'network',
      description: 'Scan for network connections and listening ports',
      syntax: 'vol -f "/path/to/file" windows.netscan',
      useCase: 'Identify network connections and socket activity',
      output: 'Offset, Proto, LocalAddr, LocalPort, ForeignAddr, ForeignPort, State, PID, Owner, Created',
      suspicious: [
        'Connections to known command and control servers',
        'Unusual outbound connections from system processes',
        'High-numbered or non-standard ports',
        'Multiple connections to same external host',
        'Connections from processes in suspicious locations'
      ]
    },
    {
      id: 'windows.netstat',
      name: 'windows.netstat',
      category: 'network',
      description: 'Traverse network connection structures',
      syntax: 'vol -f "/path/to/file" windows.netstat',
      useCase: 'Alternative network connection enumeration method',
      output: 'Offset, Proto, LocalAddr, LocalPort, ForeignAddr, ForeignPort, State, PID, Owner, Created',
      suspicious: [
        'Hidden network connections',
        'Rootkit network concealment',
        'Inconsistencies between different network enumeration methods'
      ]
    },
    {
      id: 'windows.filescan',
      name: 'windows.filescan',
      category: 'file',
      description: 'Scan for file objects in memory',
      syntax: 'vol -f "/path/to/file" windows.filescan',
      useCase: 'Find files that were recently accessed or are currently open',
      output: 'Offset, Name (file paths and names)',
      suspicious: [
        'Recently accessed malware files',
        'Suspicious file locations (temp, user directories)',
        'System files accessed by unexpected processes',
        'Recently deleted files still in memory',
        'Configuration files for malware'
      ]
    },
    {
      id: 'windows.dumpfiles',
      name: 'windows.dumpfiles',
      category: 'file',
      description: 'Extract files from memory to disk',
      syntax: 'vol -f "/path/to/file" -o "/path/to/dir" windows.dumpfiles --virtaddr <offset>',
      useCase: 'Recover and extract files from memory for analysis',
      output: 'Extracted files saved to output directory',
      suspicious: [
        'Malware executables and libraries',
        'Encrypted or packed files',
        'Recently deleted evidence',
        'Configuration and log files from malware'
      ]
    },
    {
      id: 'windows.registry.hivelist',
      name: 'windows.registry.hivelist',
      category: 'registry',
      description: 'List all registry hives in memory',
      syntax: 'vol -f "/path/to/file" windows.registry.hivelist',
      useCase: 'Identify loaded registry hives for further investigation',
      output: 'Offset, FileFullPath, File output',
      suspicious: [
        'Registry hives loaded from unusual locations',
        'Missing standard system registry hives',
        'Additional user hives indicating multiple user activity'
      ]
    },
    {
      id: 'windows.registry.printkey',
      name: 'windows.registry.printkey',
      category: 'registry',
      description: 'Print registry key contents',
      syntax: 'vol -f "/path/to/file" windows.registry.printkey --key "Software\\Microsoft\\Windows\\CurrentVersion"',
      useCase: 'Examine specific registry keys for persistence and configuration',
      output: 'Registry key structure, subkeys, and values',
      suspicious: [
        'Malware persistence entries in Run keys',
        'Modified system configuration settings',
        'Suspicious service registrations',
        'Unauthorized privilege escalation entries',
        'Evidence of credential dumping tools'
      ]
    },
    {
      id: 'windows.hashdump',
      name: 'windows.hashdump',
      category: 'system',
      description: 'Dump password hashes from SAM registry',
      syntax: 'vol -f "/path/to/file" windows.hashdump',
      useCase: 'Extract user password hashes for analysis',
      output: 'Username:RID:LM_Hash:NTLM_Hash::: format',
      suspicious: [
        'Unexpected user accounts',
        'Administrative accounts with weak hashes',
        'Evidence of hash modification or clearing',
        'Service accounts with unusual privileges'
      ]
    },
    {
      id: 'windows.lsadump',
      name: 'windows.lsadump',
      category: 'system',
      description: 'Extract LSA secrets and cached credentials',
      syntax: 'vol -f "/path/to/file" windows.lsadump',
      useCase: 'Recover cached domain credentials and LSA secrets',
      output: 'LSA secrets including cached domain credentials',
      suspicious: [
        'Cached credentials for suspicious accounts',
        'Evidence of Mimikatz or similar tool usage',
        'Modified LSA security settings',
        'Unusual service account credentials'
      ]
    },
    {
      id: 'windows.vadinfo',
      name: 'windows.vadinfo',
      category: 'memory',
      description: 'Display Virtual Address Descriptor information',
      syntax: 'vol -f "/path/to/file" windows.vadinfo --pid <PID>',
      useCase: 'Analyze process memory layout and permissions',
      output: 'PID, Process, Offset, Start, End, Tag, Protection, CommitCharge, PrivateMemory, Parent, File',
      suspicious: [
        'Executable memory regions in data sections',
        'Unusual memory protection combinations',
        'Large private memory allocations',
        'Memory regions without backing files',
        'Heap spray patterns'
      ]
    },
    {
      id: 'windows.vadyarascan',
      name: 'windows.vadyarascan',
      category: 'malware',
      description: 'Scan process VADs using YARA rules',
      syntax: 'vol -f "/path/to/file" windows.vadyarascan --yara-rules <string> --pid <PID>',
      useCase: 'Search for malware signatures in process memory regions',
      output: 'Rule matches, offsets, and context information',
      suspicious: [
        'Known malware family signatures',
        'Exploit code patterns',
        'Cryptographic constants indicating malware',
        'Command and control communication patterns',
        'Persistence mechanism indicators'
      ]
    },
    {
      id: 'windows.memmap',
      name: 'windows.memmap',
      category: 'memory',
      description: 'Print process memory map and optionally dump pages',
      syntax: 'vol -f "/path/to/file" -o "/path/to/dir" windows.memmap --dump --pid <PID>',
      useCase: 'Analyze and extract process memory layout',
      output: 'Virtual address ranges, memory types, and dumped memory files',
      suspicious: [
        'Unusual memory layout patterns',
        'Large gaps in memory indicating hiding techniques',
        'Executable code in unexpected memory regions',
        'Evidence of memory manipulation'
      ]
    },
    {
      id: 'windows.modules',
      name: 'windows.modules',
      category: 'system',
      description: 'List loaded kernel modules',
      syntax: 'vol -f "/path/to/file" windows.modules',
      useCase: 'Identify loaded kernel drivers and modules',
      output: 'Offset, Base, Size, Name, Path, File output',
      suspicious: [
        'Unsigned kernel modules',
        'Drivers loaded from unusual locations',
        'Rootkit drivers and malicious modules',
        'Recently loaded suspicious drivers',
        'Modules with no file backing'
      ]
    },
    {
      id: 'windows.driverscan',
      name: 'windows.driverscan',
      category: 'system',
      description: 'Scan for driver objects in memory',
      syntax: 'vol -f "/path/to/file" windows.driverscan',
      useCase: 'Find driver objects including potentially hidden ones',
      output: 'Offset, Start, Size, Service Key, Name, Driver Name',
      suspicious: [
        'Hidden driver objects not in modules list',
        'Drivers with suspicious service keys',
        'Rootkit drivers attempting to hide',
        'Drivers loaded without proper service registration'
      ]
    },
    {
      id: 'windows.ssdt',
      name: 'windows.ssdt',
      category: 'system',
      description: 'Display System Service Descriptor Table',
      syntax: 'vol -f "/path/to/file" windows.ssdt',
      useCase: 'Detect system call hooking and SSDT modifications',
      output: 'Entry, Name, Address, Module',
      suspicious: [
        'Modified system call addresses',
        'SSDT hooks indicating rootkit presence',
        'System calls pointing to non-system modules',
        'Missing or altered critical system calls'
      ]
    },
    {
      id: 'windows.callbacks',
      name: 'windows.callbacks',
      category: 'system',
      description: 'Display kernel callbacks',
      syntax: 'vol -f "/path/to/file" windows.callbacks',
      useCase: 'Identify registered kernel callbacks including malicious ones',
      output: 'Type, Callback, Module, Symbol, Detail',
      suspicious: [
        'Callbacks registered by unknown modules',
        'Process and thread creation callbacks by malware',
        'Image load callbacks for monitoring',
        'Registry callbacks for persistence',
        'Callbacks from unsigned or suspicious modules'
      ]
    },
    {
      id: 'windows.mftscan',
      name: 'windows.mftscan',
      category: 'file',
      description: 'Scan for MFT FILE_RECORD_SEGMENT_HEADER',
      syntax: 'vol -f "/path/to/file" windows.mftscan',
      useCase: 'Find NTFS Master File Table entries in memory',
      output: 'Offset, MFTRecord, Links, Size, Name',
      suspicious: [
        'Recently deleted files still in memory',
        'Files with modified timestamps (timestomping)',
        'Large numbers of temporary files',
        'System files in user directories',
        'Evidence of file wiping or secure deletion'
      ]
    },
    {
      id: 'windows.mbrscan',
      name: 'windows.mbrscan',
      category: 'system',
      description: 'Scan for Master Boot Record signatures',
      syntax: 'vol -f "/path/to/file" windows.mbrscan',
      useCase: 'Detect bootkit infections and MBR modifications',
      output: 'Potential MBR at physical offset, disassembly, and hex dump',
      suspicious: [
        'Modified or malicious boot code',
        'Bootkit signatures in MBR',
        'Unusual boot sector modifications',
        'Evidence of boot-level persistence'
      ]
    },
    {
      id: 'windows.symlinkscan',
      name: 'windows.symlinkscan',
      category: 'file',
      description: 'Scan for symbolic link objects',
      syntax: 'vol -f "/path/to/file" windows.symlinkscan',
      useCase: 'Find symbolic links that may be used for evasion or persistence',
      output: 'Offset, CreateTime, From, To',
      suspicious: [
        'Symbolic links to sensitive system files',
        'Links used for DLL hijacking',
        'Recently created suspicious symlinks',
        'Links pointing to unusual locations'
      ]
    },
    {
      id: 'timeliner',
      name: 'timeliner',
      category: 'timeline',
      description: 'Create comprehensive timeline from multiple plugins',
      syntax: 'vol -f "/path/to/file" timeliner',
      useCase: 'Generate timeline of system activities across multiple data sources',
      output: 'Chronological timeline with timestamps, descriptions, and sources',
      suspicious: [
        'Rapid succession of suspicious activities',
        'Time gaps indicating system manipulation',
        'Activity patterns consistent with automated malware',
        'Events occurring outside normal operational hours'
      ]
    }
  ]
};

// Export the data for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = volatilityCommands;
}
