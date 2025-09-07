# Memory Forensics Helper

A comprehensive web-based tool for digital forensic analysts specializing in memory forensics using Volatility Framework (versions 2 and 3).

**Created by [Kaliheker](https://kaliheker.tech)** - Digital forensics and cybersecurity tools

## 🎯 Purpose

This tool provides forensic analysts with:
- Complete reference for Volatility 2 and 3 commands
- Detailed use cases and expected outputs for each command
- Suspicious indicators to look for during analysis
- Side-by-side comparison between Volatility versions
- Interactive search and filtering capabilities

## 🚀 Features

### 📋 Command Reference
- **Comprehensive Database**: 50+ commands across both Volatility versions
- **Categorized Organization**: Commands grouped by analysis type (System, Process, Network, Memory, Registry, File, Malware, Timeline)
- **Detailed Information**: Each command includes syntax, use cases, outputs, and forensic indicators

### �️ Interactive Analysis Roadmap
- **Step-by-step Workflow**: Interactive flowchart for black-box memory forensics
- **Decision Points**: Guided decision making based on analysis results
- **Command Integration**: Each step shows relevant Volatility commands
- **Progress Tracking**: Visual progress indicators and completion status
- **Note Taking**: Built-in investigation notes with export functionality

### �🔍 Advanced Search
- **Multi-field Search**: Search across command names, descriptions, use cases, and outputs
- **Category Filtering**: Filter commands by analysis category
- **Real-time Results**: Instant search results with highlighted matches

### 📊 Version Comparison
- **Side-by-side Comparison**: Compare equivalent commands between Volatility 2 and 3
- **Migration Guide**: Key differences and migration points
- **Command Mapping**: Clear mapping of command equivalents

### 💡 Forensic Analysis Guidance
- **Suspicious Indicators**: What to look for in command outputs
- **Analysis Tips**: Best practices for each command category
- **Use Case Scenarios**: When and why to use specific commands
- **Professional Reporting**: Export structured reports in TXT and Markdown formats

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Font Awesome for visual elements
- **Architecture**: Vanilla JavaScript with modular class-based structure

## 📁 File Structure

```
Memory_Forensics/
├── index.html          # Main application interface
├── app.js              # Core JavaScript functionality
├── commands-data.js    # Comprehensive command database
├── roadmap-data.js     # Interactive forensic workflow data
├── styles.css          # Additional custom styles
└── README.md           # This documentation
```

## 🎮 Usage

### Getting Started
1. Open `index.html` in a modern web browser
2. Use the tabs to switch between Volatility 2, Volatility 3, Comparison, and Analysis Roadmap views
3. Search for specific commands or filter by category
4. Click on any command card for detailed information
5. Use the Interactive Roadmap for step-by-step forensic analysis guidance

### Interactive Roadmap Usage
1. Click on the "Analysis Roadmap" tab
2. Select your preferred Volatility version (2 or 3)
3. Click "Start Analysis" to begin the workflow
4. Follow the step-by-step process, making decisions based on your findings
5. **Document observations** in the yellow observation box for each step
6. **Add IOCs** using the structured IOC input system with categories:
   - File Indicators (paths, hashes, timestamps)
   - Process Indicators (PIDs, command lines, users)
   - Network Indicators (IPs, domains, ports)
   - Registry Indicators (keys, values, modifications)
   - Memory Indicators (addresses, protections, content)
   - User Activity (logins, access patterns)
   - Malware Indicators (families, signatures, C2s)
   - Other Custom Indicators
7. Mark steps as complete and take notes during your investigation
8. Export comprehensive analysis report including all observations and IOCs:
   - **TXT Format**: Plain text report for basic documentation
   - **Markdown Format**: Structured report with formatting, tables, and professional layout

### Keyboard Shortcuts
- `Ctrl/Cmd + K`: Focus search input
- `Escape`: Close modal dialogs
- `Ctrl/Cmd + Shift + ?`: Show help

### Search Tips
- Search across all command fields (name, description, use case, output)
- Use category filters to narrow results
- Click command cards for detailed analysis guidance

## 🔬 Command Categories

### System Information
- **imageinfo/windows.info**: System profile and basic information
- **envars**: Environment variables analysis
- **hashdump**: Password hash extraction

### Process Analysis
- **pslist/windows.pslist**: Running process enumeration
- **psscan/windows.psscan**: Process scanning (including hidden)
- **pstree/windows.pstree**: Process tree visualization
- **cmdline/windows.cmdline**: Command line arguments
- **dlllist/windows.dlllist**: Loaded DLLs per process

### Network Analysis
- **netscan/windows.netscan**: Network connection enumeration
- **netstat/windows.netstat**: Network statistics
- **connscan/windows.connections**: Network connection scanning

### Memory Analysis
- **malfind/windows.malfind**: Malicious code detection
- **vadinfo/windows.vadinfo**: Virtual Address Descriptor analysis
- **memmap**: Memory mapping analysis

### Registry Analysis
- **hivelist/windows.registry.hivelist**: Registry hive enumeration
- **printkey/windows.registry.printkey**: Registry key reading
- **userassist**: User activity tracking

### File System Analysis
- **filescan/windows.filescan**: File object enumeration
- **dumpfiles/windows.dumpfiles**: File extraction
- **mftparser**: Master File Table analysis

### Malware Detection
- **yarascan/windows.vadyarascan**: YARA rule scanning
- **apihooks**: API hook detection
- **ssdt**: System Service Descriptor Table analysis

### Timeline Analysis
- **timeliner**: Timeline creation
- **shellbags**: Windows Explorer activity
- **mftparser**: File system timeline

## 🎯 Forensic Analysis Workflow

### Black-box Memory Forensics Roadmap
The interactive roadmap provides a structured approach to memory forensics analysis:

1. **Initial System Identification**
   - Start with `imageinfo` to identify the OS profile
   - Use `kdbgscan` if profile detection fails
   - Fallback to `hivescan` for registry-based profile identification

2. **Process Analysis**
   - Enumerate running processes with `pslist`
   - Scan for hidden processes using `psscan`
   - Extract detailed process information

3. **Malware Detection**
   - Use `malfind` and `yarascan` for malware identification
   - Analyze suspicious processes and memory regions

4. **Network Analysis**
   - Examine network connections with `netscan`
   - Investigate suspicious network activity

5. **Artifact Collection**
   - Analyze registry for persistence mechanisms
   - Examine file system artifacts
   - Create timeline analysis

6. **Documentation and Reporting**
   - Document findings and IOCs systematically
   - Record observations for each analysis step
   - Generate comprehensive forensic reports
   - Export structured IOC data for threat intelligence

### IOC Categories and Management
The tool provides structured input for various types of indicators:

**File Indicators**: File paths, hashes (MD5/SHA1/SHA256), sizes, timestamps
**Process Indicators**: Process names, PIDs, PPIDs, command lines, start times, user accounts
**Network Indicators**: IP addresses, domains/URLs, ports, protocols, connection states
**Registry Indicators**: Registry keys, value names/data, modification times, hives
**Memory Indicators**: Memory addresses, sizes, protection flags, content descriptions
**User Activity**: Usernames, login times, activity types, resources accessed
**Malware Indicators**: Malware families, signature matches, behaviors, C2 servers
**Custom Indicators**: Flexible category for other types of evidence

### Traditional Workflow Examples

### 1. Initial Triage
```bash
# Volatility 2
volatility -f memory.dmp --profile=Win7SP1x64 imageinfo
volatility -f memory.dmp --profile=Win7SP1x64 pslist

# Volatility 3
vol -f memory.dmp windows.info
vol -f memory.dmp windows.pslist
```

### 2. Process Investigation
```bash
# Look for suspicious processes
volatility -f memory.dmp --profile=Win7SP1x64 psscan
volatility -f memory.dmp --profile=Win7SP1x64 malfind
```

### 3. Network Analysis
```bash
# Check network connections
volatility -f memory.dmp --profile=Win7SP1x64 netscan
```

### 4. Evidence Collection
```bash
# Dump suspicious files
volatility -f memory.dmp --profile=Win7SP1x64 dumpfiles -D output/
```

## 🔍 What to Look For

### Suspicious Process Indicators
- Processes running from unusual locations (temp directories)
- Processes with suspicious parent-child relationships
- Processes with unusual command line arguments
- Hidden or unlinked processes

### Network Anomalies
- Connections to suspicious IP addresses or domains
- Unusual ports or protocols
- Processes making unexpected network connections
- Evidence of lateral movement

### Memory Anomalies
- Executable code in non-executable memory regions
- Signs of code injection or process hollowing
- Unusual memory protection flags
- Presence of known malware signatures

### Registry Indicators
- Modifications to autostart locations
- Suspicious service installations
- Recent changes to critical registry keys
- Evidence of persistence mechanisms

## 📚 Additional Resources

### Volatility Documentation
- [Volatility 2 Documentation](https://github.com/volatilityfoundation/volatility/wiki)
- [Volatility 3 Documentation](https://volatility3.readthedocs.io/)

### Forensic References
- [Digital Forensics and Incident Response (DFIR) Community](https://www.dfir.training/)
- [SANS Digital Forensics](https://www.sans.org/cyber-security-courses/advanced-incident-response-threat-hunting-training/)

## 🤝 Contributing

This tool is designed to be continuously updated with new commands and analysis techniques. Contributions are welcome for:

- New Volatility commands or plugins
- Additional suspicious indicators
- Improved analysis guidance
- UI/UX enhancements

## 📄 License

This project is created for educational and forensic analysis purposes. Please ensure compliance with your organization's policies and applicable laws when conducting memory forensics analysis.

## ⚠️ Disclaimer

This tool is provided for educational and professional forensic analysis purposes only. Users are responsible for ensuring compliance with applicable laws, regulations, and organizational policies when conducting digital forensics investigations.

---

## 👨‍💻 Developer

**Created by [Kaliheker](https://kaliheker.tech)**

- 🌐 Website: [kaliheker.tech](https://kaliheker.tech)
- 🔧 Specialization: Digital Forensics & Cybersecurity Tools
- 📧 Professional cybersecurity solutions and forensic analysis tools

### Other Tools & Resources
Visit [kaliheker.tech](https://kaliheker.tech) for more:
- Digital forensics utilities
- Cybersecurity analysis tools
- Incident response resources
- Educational materials

---

**Built for Digital Forensic Professionals** | **Memory Analysis Made Easier** | **© 2025 Kaliheker**
