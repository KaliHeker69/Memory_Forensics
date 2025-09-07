// Main application JavaScript
class MemoryForensicsApp {
    constructor() {
        this.currentTab = 'vol2';
        this.searchTerm = '';
        this.categoryFilter = '';
        this.filteredCommands = [];
        
        this.initializeEventListeners();
        this.loadCommands();
    }

    initializeEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterCommands();
        });

        // Clear search
        document.getElementById('clearSearch').addEventListener('click', () => {
            searchInput.value = '';
            this.searchTerm = '';
            document.getElementById('categoryFilter').value = '';
            this.categoryFilter = '';
            this.filterCommands();
        });

        // Category filter
        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.categoryFilter = e.target.value;
            this.filterCommands();
        });

        // Modal functionality
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('commandModal').addEventListener('click', (e) => {
            if (e.target.id === 'commandModal') {
                this.closeModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(button => {
            button.classList.remove('active', 'bg-white', 'text-blue-600', 'shadow-sm');
            button.classList.add('text-gray-500', 'hover:text-gray-700');
        });

        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        activeButton.classList.add('active', 'bg-white', 'text-blue-600', 'shadow-sm');
        activeButton.classList.remove('text-gray-500', 'hover:text-gray-700');

        this.currentTab = tabName;
        this.loadCommands();
    }

    loadCommands() {
        if (this.currentTab === 'comparison') {
            this.loadComparisonView();
        } else if (this.currentTab === 'roadmap') {
            this.loadRoadmapView();
        } else {
            this.filterCommands();
        }
    }

    filterCommands() {
        if (this.currentTab === 'comparison' || this.currentTab === 'roadmap') return;

        const commands = volatilityCommands[this.currentTab] || [];
        
        this.filteredCommands = commands.filter(command => {
            const matchesSearch = !this.searchTerm || 
                command.name.toLowerCase().includes(this.searchTerm) ||
                command.description.toLowerCase().includes(this.searchTerm) ||
                command.useCase.toLowerCase().includes(this.searchTerm) ||
                command.output.toLowerCase().includes(this.searchTerm) ||
                command.suspicious.some(s => s.toLowerCase().includes(this.searchTerm));

            const matchesCategory = !this.categoryFilter || command.category === this.categoryFilter;

            return matchesSearch && matchesCategory;
        });

        this.renderCommands();
    }

    renderCommands() {
        const grid = document.getElementById('commandsGrid');
        const noResults = document.getElementById('noResults');

        if (this.filteredCommands.length === 0) {
            grid.innerHTML = '';
            noResults.classList.remove('hidden');
            return;
        }

        noResults.classList.add('hidden');
        
        grid.innerHTML = this.filteredCommands.map(command => `
            <div class="command-card bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-300" onclick="app.showCommandDetails('${command.id}')">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                        ${this.getCategoryIcon(command.category)}
                        <h3 class="text-lg font-semibold text-gray-900">${this.highlightText(command.name)}</h3>
                    </div>
                    <span class="px-2 py-1 text-xs font-medium rounded-full ${this.getCategoryColor(command.category)}">
                        ${command.category}
                    </span>
                </div>
                
                <p class="text-gray-600 mb-4 text-sm">${this.highlightText(command.description)}</p>
                
                <div class="mb-4">
                    <h4 class="text-sm font-medium text-gray-700 mb-2">Use Case:</h4>
                    <p class="text-xs text-gray-600">${this.highlightText(command.useCase)}</p>
                </div>
                
                <div class="mb-4">
                    <h4 class="text-sm font-medium text-gray-700 mb-2">Suspicious Indicators:</h4>
                    <div class="flex flex-wrap gap-1">
                        ${command.suspicious.slice(0, 2).map(indicator => `
                            <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                ${indicator.length > 30 ? indicator.substring(0, 30) + '...' : indicator}
                            </span>
                        `).join('')}
                        ${command.suspicious.length > 2 ? `<span class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">+${command.suspicious.length - 2} more</span>` : ''}
                    </div>
                </div>
                
                <div class="flex items-center justify-between text-xs text-gray-500">
                    <span><i class="fas fa-terminal mr-1"></i> ${this.currentTab === 'vol2' ? 'Volatility 2' : 'Volatility 3'}</span>
                    <span class="text-blue-600 font-medium">Click for details →</span>
                </div>
            </div>
        `).join('');
    }

    loadComparisonView() {
        const grid = document.getElementById('commandsGrid');
        const noResults = document.getElementById('noResults');
        
        noResults.classList.add('hidden');
        
        // Create comparison mapping
        const vol2Commands = volatilityCommands.vol2;
        const vol3Commands = volatilityCommands.vol3;
        
        const comparisons = [
            { vol2: 'imageinfo', vol3: 'windows.info', category: 'System Information' },
            { vol2: 'pslist', vol3: 'windows.pslist', category: 'Process Analysis' },
            { vol2: 'psscan', vol3: 'windows.psscan', category: 'Process Analysis' },
            { vol2: 'pstree', vol3: 'windows.pstree', category: 'Process Analysis' },
            { vol2: 'cmdline', vol3: 'windows.cmdline', category: 'Process Analysis' },
            { vol2: 'dlllist', vol3: 'windows.dlllist', category: 'Process Analysis' },
            { vol2: 'handles', vol3: 'windows.handles', category: 'Process Analysis' },
            { vol2: 'malfind', vol3: 'windows.malfind', category: 'Malware Detection' },
            { vol2: 'netscan', vol3: 'windows.netscan', category: 'Network Analysis' },
            { vol2: 'netstat', vol3: 'windows.netstat', category: 'Network Analysis' },
            { vol2: 'filescan', vol3: 'windows.filescan', category: 'File Analysis' },
            { vol2: 'dumpfiles', vol3: 'windows.dumpfiles', category: 'File Analysis' },
            { vol2: 'hivelist', vol3: 'windows.registry.hivelist', category: 'Registry Analysis' },
            { vol2: 'printkey', vol3: 'windows.registry.printkey', category: 'Registry Analysis' },
            { vol2: 'hashdump', vol3: 'windows.hashdump', category: 'Credential Analysis' },
            { vol2: 'lsadump', vol3: 'windows.lsadump', category: 'Credential Analysis' },
            { vol2: 'yarascan', vol3: 'windows.vadyarascan', category: 'Malware Detection' }
        ];

        grid.innerHTML = `
            <div class="col-span-full">
                <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
                        <h2 class="text-2xl font-bold mb-2">
                            <i class="fas fa-balance-scale mr-3"></i>
                            Volatility 2 vs Volatility 3 Command Comparison
                        </h2>
                        <p class="text-blue-100">Compare equivalent commands between Volatility versions</p>
                    </div>
                    
                    <div class="p-6">
                        <div class="overflow-x-auto">
                            <table class="w-full table-auto">
                                <thead>
                                    <tr class="border-b-2 border-gray-200">
                                        <th class="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                                        <th class="text-left py-3 px-4 font-semibold text-gray-700">Volatility 2</th>
                                        <th class="text-left py-3 px-4 font-semibold text-gray-700">Volatility 3</th>
                                        <th class="text-left py-3 px-4 font-semibold text-gray-700">Key Differences</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${comparisons.map(comp => {
                                        const vol2Cmd = vol2Commands.find(c => c.id === comp.vol2);
                                        const vol3Cmd = vol3Commands.find(c => c.id === comp.vol3);
                                        return `
                                            <tr class="border-b border-gray-100 hover:bg-gray-50">
                                                <td class="py-4 px-4">
                                                    <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                        ${comp.category}
                                                    </span>
                                                </td>
                                                <td class="py-4 px-4">
                                                    <div class="font-mono text-sm bg-gray-100 p-2 rounded">
                                                        ${vol2Cmd ? vol2Cmd.name : comp.vol2}
                                                    </div>
                                                    <div class="text-xs text-gray-600 mt-1">
                                                        ${vol2Cmd ? vol2Cmd.syntax : 'Command syntax not available'}
                                                    </div>
                                                </td>
                                                <td class="py-4 px-4">
                                                    <div class="font-mono text-sm bg-gray-100 p-2 rounded">
                                                        ${vol3Cmd ? vol3Cmd.name : comp.vol3}
                                                    </div>
                                                    <div class="text-xs text-gray-600 mt-1">
                                                        ${vol3Cmd ? vol3Cmd.syntax : 'Command syntax not available'}
                                                    </div>
                                                </td>
                                                <td class="py-4 px-4 text-sm text-gray-600">
                                                    ${this.getCommandDifferences(comp.vol2, comp.vol3)}
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                        
                        <div class="mt-8 p-4 bg-blue-50 rounded-lg">
                            <h3 class="font-semibold text-blue-900 mb-2">
                                <i class="fas fa-info-circle mr-2"></i>
                                Key Migration Points
                            </h3>
                            <ul class="text-sm text-blue-800 space-y-1">
                                <li>• Volatility 3 uses a unified command structure without profile specification</li>
                                <li>• Output format is more structured and consistent across commands</li>
                                <li>• Many commands have been reorganized under OS-specific namespaces (windows.*, linux.*, mac.*)</li>
                                <li>• Performance improvements and better memory management in Volatility 3</li>
                                <li>• Some Volatility 2 plugins may not have direct equivalents in Volatility 3</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    loadRoadmapView() {
        const grid = document.getElementById('commandsGrid');
        const noResults = document.getElementById('noResults');
        
        noResults.classList.add('hidden');
        
        grid.innerHTML = `
            <div class="col-span-full">
                <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
                        <h2 class="text-2xl font-bold mb-2">
                            <i class="fas fa-route mr-3"></i>
                            Interactive Black-box Memory Forensics Roadmap
                        </h2>
                        <p class="text-purple-100">Follow this step-by-step workflow for comprehensive memory analysis</p>
                    </div>
                    
                    <div class="p-6">
                        <!-- Roadmap Controls -->
                        <div class="mb-6 flex flex-wrap gap-4 items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <button id="resetRoadmap" class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                                    <i class="fas fa-refresh mr-2"></i>Reset Analysis
                                </button>
                                <div class="flex items-center space-x-2">
                                    <label class="text-sm font-medium text-gray-700">Volatility Version:</label>
                                    <select id="roadmapVersion" class="border border-gray-300 rounded-md px-3 py-1 text-sm">
                                        <option value="vol2">Volatility 2</option>
                                        <option value="vol3">Volatility 3</option>
                                    </select>
                                </div>
                            </div>
                            <div class="text-sm text-gray-600">
                                <span class="inline-flex items-center mr-4">
                                    <span class="w-3 h-3 bg-green-500 rounded-full mr-2"></span>Completed
                                </span>
                                <span class="inline-flex items-center mr-4">
                                    <span class="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Current
                                </span>
                                <span class="inline-flex items-center">
                                    <span class="w-3 h-3 bg-gray-300 rounded-full mr-2"></span>Pending
                                </span>
                            </div>
                        </div>

                        <!-- Interactive Roadmap Canvas -->
                        <div class="bg-gray-50 rounded-lg p-6 min-h-screen relative overflow-auto">
                            <div id="roadmapCanvas" class="relative w-full h-full">
                                <!-- Dynamic roadmap will be rendered here -->
                            </div>
                        </div>

                        <!-- Current Step Panel -->
                        <div id="currentStepPanel" class="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                            <h3 class="font-semibold text-blue-900 mb-2">Current Step</h3>
                            <div id="currentStepContent">
                                <p class="text-blue-800">Click on "Start Analysis" to begin the forensic workflow</p>
                            </div>
                        </div>

                        <!-- Analysis Progress -->
                        <div class="mt-6 bg-white border border-gray-200 rounded-lg p-4">
                            <h3 class="font-semibold text-gray-900 mb-3">Analysis Progress</h3>
                            <div class="space-y-2">
                                <div class="flex justify-between text-sm">
                                    <span>Completed Steps</span>
                                    <span id="progressText">0 / 0</span>
                                </div>
                                <div class="w-full bg-gray-200 rounded-full h-2">
                                    <div id="progressBar" class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
                                </div>
                            </div>
                        </div>

                        <!-- Forensic Notes -->
                        <div class="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <h3 class="font-semibold text-yellow-900 mb-3">
                                <i class="fas fa-sticky-note mr-2"></i>Investigation Notes
                            </h3>
                            <textarea id="forensicNotes" 
                                      class="w-full h-24 border border-gray-300 rounded-md p-3 text-sm resize-none"
                                      placeholder="Document your findings, IOCs, and observations during the analysis..."></textarea>
                            <div class="mt-2 flex justify-between items-center text-xs text-gray-600">
                                <span>Notes are automatically saved locally</span>
                                <div class="export-button-group">
                                    <button id="exportNotes" class="export-button text-blue-600 hover:text-blue-800 px-2 py-1 rounded transition">
                                        <i class="fas fa-file-alt mr-1"></i>Export TXT
                                    </button>
                                    <button id="exportMarkdown" class="export-button text-purple-600 hover:text-purple-800 px-2 py-1 rounded transition">
                                        <i class="fab fa-markdown mr-1"></i>Export MD
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Initialize roadmap after DOM is ready
        setTimeout(() => {
            this.initializeRoadmap();
        }, 100);
    }

    initializeRoadmap() {
        this.roadmapState = {
            currentNode: 'start',
            completedNodes: new Set(),
            volatilityVersion: 'vol2',
            notes: '',
            stepObservations: {}, // Store observations for each step
            stepIOCs: {} // Store IOCs for each step
        };

        this.renderRoadmap();
        this.setupRoadmapEventListeners();
        this.loadSavedNotes();
        this.loadSavedData();
    }

    setupRoadmapEventListeners() {
        // Reset roadmap
        document.getElementById('resetRoadmap')?.addEventListener('click', () => {
            this.roadmapState.currentNode = 'start';
            this.roadmapState.completedNodes.clear();
            this.roadmapState.stepObservations = {};
            this.roadmapState.stepIOCs = {};
            this.renderRoadmap();
            this.updateCurrentStep('start');
            this.saveData();
        });

        // Version selector
        document.getElementById('roadmapVersion')?.addEventListener('change', (e) => {
            this.roadmapState.volatilityVersion = e.target.value;
            this.renderRoadmap();
        });

        // Notes handling
        const notesTextarea = document.getElementById('forensicNotes');
        if (notesTextarea) {
            notesTextarea.addEventListener('input', (e) => {
                this.roadmapState.notes = e.target.value;
                localStorage.setItem('forensicNotes', e.target.value);
                this.saveData();
            });
        }

        // Export notes
        document.getElementById('exportNotes')?.addEventListener('click', () => {
            this.exportNotes();
            this.showExportSuccess('exportNotes');
        });

        // Export markdown
        document.getElementById('exportMarkdown')?.addEventListener('click', () => {
            this.exportMarkdown();
            this.showExportSuccess('exportMarkdown');
        });
    }

    renderRoadmap() {
        const canvas = document.getElementById('roadmapCanvas');
        if (!canvas) return;

        const nodes = forensicsRoadmap.nodes;
        let html = '';

        // Create SVG for connections
        html += `<svg class="absolute inset-0 w-full h-full pointer-events-none" style="z-index: 1;">`;
        
        // Draw connections
        nodes.forEach(node => {
            if (node.nextNodes) {
                node.nextNodes.forEach(nextId => {
                    const nextNode = nodes.find(n => n.id === nextId);
                    if (nextNode) {
                        const isActive = this.roadmapState.completedNodes.has(node.id);
                        html += `
                            <line x1="${node.position.x + 60}" y1="${node.position.y + 40}" 
                                  x2="${nextNode.position.x + 60}" y2="${nextNode.position.y + 40}"
                                  stroke="${isActive ? '#10b981' : '#d1d5db'}" 
                                  stroke-width="2" 
                                  marker-end="url(#arrowhead${isActive ? '-active' : ''})" />
                        `;
                    }
                });
            }
            
            // Draw decision branches
            if (node.type === 'decision' && node.branches) {
                Object.entries(node.branches).forEach(([decision, nextIds]) => {
                    nextIds.forEach(nextId => {
                        const nextNode = nodes.find(n => n.id === nextId);
                        if (nextNode) {
                            const isActive = this.roadmapState.completedNodes.has(node.id);
                            html += `
                                <line x1="${node.position.x + 60}" y1="${node.position.y + 40}" 
                                      x2="${nextNode.position.x + 60}" y2="${nextNode.position.y + 40}"
                                      stroke="${isActive ? '#10b981' : '#d1d5db'}" 
                                      stroke-width="2" 
                                      stroke-dasharray="${decision === 'no' ? '5,5' : '0'}"
                                      marker-end="url(#arrowhead${isActive ? '-active' : ''})" />
                                <text x="${(node.position.x + nextNode.position.x) / 2}" 
                                      y="${(node.position.y + nextNode.position.y) / 2 - 5}" 
                                      fill="${isActive ? '#059669' : '#6b7280'}" 
                                      font-size="12" text-anchor="middle">
                                    ${decision}
                                </text>
                            `;
                        }
                    });
                });
            }
        });

        // Add arrow markers
        html += `
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#d1d5db" />
                </marker>
                <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                </marker>
            </defs>
        `;
        
        html += `</svg>`;

        // Create nodes
        nodes.forEach(node => {
            const isCompleted = this.roadmapState.completedNodes.has(node.id);
            const isCurrent = this.roadmapState.currentNode === node.id;
            const hasObservations = this.roadmapState.stepObservations[node.id] && this.roadmapState.stepObservations[node.id].trim();
            const hasIOCs = this.roadmapState.stepIOCs[node.id] && this.roadmapState.stepIOCs[node.id].length > 0;
            const hasData = hasObservations || hasIOCs;
            
            let nodeClass = 'roadmap-node ';
            let iconClass = '';
            let bgColor = '';

            switch (node.type) {
                case 'start':
                    nodeClass += 'start-node ';
                    iconClass = 'fas fa-play';
                    bgColor = isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-500' : 'bg-purple-500';
                    break;
                case 'process':
                    nodeClass += 'process-node ';
                    iconClass = 'fas fa-cog';
                    bgColor = isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-500' : 'bg-yellow-500';
                    break;
                case 'decision':
                    nodeClass += 'decision-node ';
                    iconClass = 'fas fa-question';
                    bgColor = isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-500' : 'bg-purple-400';
                    break;
                case 'result':
                    nodeClass += 'result-node ';
                    iconClass = 'fas fa-flag-checkered';
                    bgColor = isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-500' : 'bg-red-500';
                    break;
                case 'end':
                    nodeClass += 'end-node ';
                    iconClass = 'fas fa-stop';
                    bgColor = isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-500' : 'bg-gray-500';
                    break;
                default:
                    bgColor = 'bg-gray-400';
                    iconClass = 'fas fa-circle';
            }

            html += `
                <div class="${nodeClass} absolute cursor-pointer transform hover:scale-105 transition-all duration-200 ${hasData ? 'step-has-data' : ''}"
                     style="left: ${node.position.x}px; top: ${node.position.y}px; z-index: 10;"
                     onclick="app.selectRoadmapNode('${node.id}')">
                    <div class="relative">
                        <div class="${bgColor} text-white rounded-lg p-3 shadow-lg min-w-32 text-center">
                            <div class="flex items-center justify-center mb-2">
                                <i class="${iconClass} text-lg"></i>
                                ${isCurrent ? '<span class="absolute -top-2 -right-2 w-4 h-4 bg-blue-600 rounded-full animate-pulse"></span>' : ''}
                            </div>
                            <div class="text-sm font-semibold">${node.title}</div>
                        </div>
                        ${isCompleted ? '<div class="absolute -top-2 -right-2 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center"><i class="fas fa-check text-white text-xs"></i></div>' : ''}
                        ${hasData ? `
                            <div class="absolute -bottom-2 -right-2 flex space-x-1">
                                ${hasObservations ? '<div class="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center" title="Has observations"><i class="fas fa-eye text-white text-xs"></i></div>' : ''}
                                ${hasIOCs ? '<div class="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center" title="Has IOCs"><i class="fas fa-exclamation-triangle text-white text-xs"></i></div>' : ''}
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        });

        canvas.innerHTML = html;
        this.updateProgress();
    }

    selectRoadmapNode(nodeId) {
        const node = forensicsRoadmap.nodes.find(n => n.id === nodeId);
        if (!node) return;

        // Update current step
        this.roadmapState.currentNode = nodeId;
        this.updateCurrentStep(nodeId);
        this.renderRoadmap();
    }

    updateCurrentStep(nodeId) {
        const node = forensicsRoadmap.nodes.find(n => n.id === nodeId);
        const panel = document.getElementById('currentStepContent');
        
        if (!node || !panel) return;

        let content = `
            <div class="space-y-4">
                <div>
                    <h4 class="font-semibold text-blue-900 text-lg">${node.title}</h4>
                    <p class="text-blue-800 mt-1">${node.description}</p>
                </div>
        `;

        // Add commands if available
        if (node.commands) {
            const selectedVersion = this.roadmapState.volatilityVersion;
            const command = node.commands[selectedVersion];
            
            content += `
                <div class="bg-gray-800 text-green-400 p-3 rounded-lg font-mono text-sm">
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-gray-400">Command:</span>
                        <button onclick="app.copyText('${command.replace(/'/g, "\\'")}')" 
                                class="text-xs bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded transition">
                            <i class="fas fa-copy mr-1"></i>Copy
                        </button>
                    </div>
                    <code>${command}</code>
                </div>
            `;
        }

        // Add analysis tips
        const tips = forensicsRoadmap.analysisTips[nodeId];
        if (tips) {
            content += `
                <div>
                    <h5 class="font-medium text-blue-900 mb-2">Analysis Tips:</h5>
                    <ul class="text-sm text-blue-800 space-y-1">
                        ${tips.map(tip => `<li class="flex items-start"><i class="fas fa-chevron-right mr-2 mt-1 text-xs"></i>${tip}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Add action buttons
        content += `
            <div class="flex space-x-2 pt-2">
                <button onclick="app.completeStep('${nodeId}')" 
                        class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
                    <i class="fas fa-check mr-2"></i>Mark Complete
                </button>
        `;

        if (node.type === 'decision' && node.branches) {
            Object.keys(node.branches).forEach(decision => {
                content += `
                    <button onclick="app.makeDecision('${nodeId}', '${decision}')" 
                            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm">
                        ${decision.charAt(0).toUpperCase() + decision.slice(1)}
                    </button>
                `;
            });
        }

        content += `
            </div>

            <!-- Observations and IOCs Section -->
            <div class="mt-6 space-y-4">
                <!-- Observations -->
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-3">
                        <h5 class="font-semibold text-yellow-900">
                            <i class="fas fa-eye mr-2"></i>Observations for this Step
                        </h5>
                        <button onclick="app.saveStepObservations('${nodeId}')" 
                                class="text-sm bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition">
                            Save
                        </button>
                    </div>
                    <textarea id="stepObservations_${nodeId}" 
                              class="w-full h-20 border border-gray-300 rounded-md p-2 text-sm resize-none"
                              placeholder="Document your observations, findings, and analysis results for this step...">${this.roadmapState.stepObservations[nodeId] || ''}</textarea>
                </div>

                <!-- IOCs -->
                <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-3">
                        <h5 class="font-semibold text-red-900">
                            <i class="fas fa-exclamation-triangle mr-2"></i>Indicators of Compromise (IOCs)
                        </h5>
                        <button onclick="app.addIOC('${nodeId}')" 
                                class="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition">
                            <i class="fas fa-plus mr-1"></i>Add IOC
                        </button>
                    </div>
                    <div id="iocContainer_${nodeId}" class="space-y-2">
                        ${this.renderIOCs(nodeId)}
                    </div>
                </div>
            </div>

        </div>
        `;

        panel.innerHTML = content;
    }

    renderIOCs(nodeId) {
        const iocs = this.roadmapState.stepIOCs[nodeId] || [];
        
        if (iocs.length === 0) {
            return '<p class="text-sm text-gray-600 italic">No IOCs recorded for this step yet.</p>';
        }

        return iocs.map((ioc, index) => `
            <div class="bg-white border border-red-200 rounded-md p-3 relative">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center space-x-2">
                        <i class="${forensicsRoadmap.iocCategories[ioc.category]?.icon || 'fas fa-exclamation-triangle'} text-red-600"></i>
                        <span class="font-medium text-sm text-red-900">${forensicsRoadmap.iocCategories[ioc.category]?.name || 'Other'}</span>
                    </div>
                    <button onclick="app.removeIOC('${nodeId}', ${index})" 
                            class="text-xs text-red-600 hover:text-red-800">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="grid grid-cols-2 gap-2 text-xs">
                    ${Object.entries(ioc.data).map(([key, value]) => `
                        <div>
                            <span class="font-medium text-gray-700">${key}:</span>
                            <span class="text-gray-600">${value || 'N/A'}</span>
                        </div>
                    `).join('')}
                </div>
                ${ioc.notes ? `<div class="mt-2 text-xs text-gray-600"><strong>Notes:</strong> ${ioc.notes}</div>` : ''}
            </div>
        `).join('');
    }

    saveStepObservations(nodeId) {
        const textarea = document.getElementById(`stepObservations_${nodeId}`);
        if (textarea) {
            this.roadmapState.stepObservations[nodeId] = textarea.value;
            this.saveData();
            
            // Show success feedback
            const button = event.target;
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check mr-1"></i>Saved!';
            button.classList.add('bg-green-600');
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('bg-green-600');
            }, 2000);
        }
    }

    addIOC(nodeId) {
        // Create modal for IOC input
        this.showIOCModal(nodeId);
    }

    showIOCModal(nodeId) {
        const modalHtml = `
            <div id="iocModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div class="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-4">
                            <h3 class="text-lg font-semibold text-gray-900">Add Indicator of Compromise</h3>
                            <button onclick="app.closeIOCModal()" class="text-gray-500 hover:text-gray-700">
                                <i class="fas fa-times text-xl"></i>
                            </button>
                        </div>
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">IOC Category</label>
                                <select id="iocCategory" class="w-full border border-gray-300 rounded-md px-3 py-2" onchange="app.updateIOCFields()">
                                    ${Object.entries(forensicsRoadmap.iocCategories).map(([key, cat]) => `
                                        <option value="${key}">${cat.name}</option>
                                    `).join('')}
                                </select>
                            </div>
                            
                            <div id="iocFields" class="space-y-3">
                                <!-- Dynamic fields will be populated here -->
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                                <textarea id="iocNotes" class="w-full border border-gray-300 rounded-md px-3 py-2 h-20 resize-none"
                                         placeholder="Additional context, analysis notes, or threat intelligence..."></textarea>
                            </div>
                            
                            <div class="flex justify-end space-x-3 pt-4">
                                <button onclick="app.closeIOCModal()" 
                                        class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                                    Cancel
                                </button>
                                <button onclick="app.saveIOC('${nodeId}')" 
                                        class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
                                    Add IOC
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if present
        const existingModal = document.getElementById('iocModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        this.updateIOCFields();
    }

    updateIOCFields() {
        const category = document.getElementById('iocCategory')?.value;
        const fieldsContainer = document.getElementById('iocFields');
        
        if (!category || !fieldsContainer) return;
        
        const categoryData = forensicsRoadmap.iocCategories[category];
        if (!categoryData) return;
        
        fieldsContainer.innerHTML = categoryData.fields.map(field => `
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">${field}</label>
                <input type="text" 
                       id="iocField_${field.replace(/\s+/g, '_').toLowerCase()}" 
                       class="w-full border border-gray-300 rounded-md px-3 py-2"
                       placeholder="Enter ${field.toLowerCase()}...">
            </div>
        `).join('');
    }

    saveIOC(nodeId) {
        const category = document.getElementById('iocCategory')?.value;
        const notes = document.getElementById('iocNotes')?.value || '';
        
        if (!category) return;
        
        const categoryData = forensicsRoadmap.iocCategories[category];
        const iocData = {};
        
        // Collect field data
        categoryData.fields.forEach(field => {
            const fieldId = `iocField_${field.replace(/\s+/g, '_').toLowerCase()}`;
            const input = document.getElementById(fieldId);
            iocData[field] = input?.value || '';
        });
        
        // Check if at least one field has data
        const hasData = Object.values(iocData).some(value => value.trim() !== '');
        if (!hasData) {
            alert('Please fill in at least one field for the IOC.');
            return;
        }
        
        // Initialize IOCs array for this step if it doesn't exist
        if (!this.roadmapState.stepIOCs[nodeId]) {
            this.roadmapState.stepIOCs[nodeId] = [];
        }
        
        // Add the IOC
        this.roadmapState.stepIOCs[nodeId].push({
            category,
            data: iocData,
            notes,
            timestamp: new Date().toISOString()
        });
        
        this.saveData();
        this.closeIOCModal();
        
        // Refresh the IOC display
        const container = document.getElementById(`iocContainer_${nodeId}`);
        if (container) {
            container.innerHTML = this.renderIOCs(nodeId);
        }
    }

    removeIOC(nodeId, index) {
        if (confirm('Are you sure you want to remove this IOC?')) {
            this.roadmapState.stepIOCs[nodeId].splice(index, 1);
            this.saveData();
            
            // Refresh the IOC display
            const container = document.getElementById(`iocContainer_${nodeId}`);
            if (container) {
                container.innerHTML = this.renderIOCs(nodeId);
            }
        }
    }

    closeIOCModal() {
        const modal = document.getElementById('iocModal');
        if (modal) {
            modal.remove();
        }
    }

    completeStep(nodeId) {
        // Save current step observations before completing
        this.saveStepObservations(nodeId);
        
        this.roadmapState.completedNodes.add(nodeId);
        
        const node = forensicsRoadmap.nodes.find(n => n.id === nodeId);
        if (node && node.nextNodes && node.nextNodes.length === 1) {
            this.roadmapState.currentNode = node.nextNodes[0];
            this.updateCurrentStep(node.nextNodes[0]);
        }
        
        this.renderRoadmap();
        this.saveData();
    }

    makeDecision(nodeId, decision) {
        // Save current step observations before making decision
        this.saveStepObservations(nodeId);
        
        this.roadmapState.completedNodes.add(nodeId);
        
        const node = forensicsRoadmap.nodes.find(n => n.id === nodeId);
        if (node && node.branches && node.branches[decision]) {
            const nextNode = node.branches[decision][0];
            this.roadmapState.currentNode = nextNode;
            this.updateCurrentStep(nextNode);
        }
        
        this.renderRoadmap();
        this.saveData();
    }

    updateProgress() {
        const totalNodes = forensicsRoadmap.nodes.filter(n => n.type !== 'decision').length;
        const completedCount = Array.from(this.roadmapState.completedNodes).filter(id => {
            const node = forensicsRoadmap.nodes.find(n => n.id === id);
            return node && node.type !== 'decision';
        }).length;
        
        const percentage = totalNodes > 0 ? (completedCount / totalNodes) * 100 : 0;
        
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        
        if (progressBar) progressBar.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${completedCount} / ${totalNodes}`;
    }

    loadSavedNotes() {
        const savedNotes = localStorage.getItem('forensicNotes');
        const notesTextarea = document.getElementById('forensicNotes');
        if (savedNotes && notesTextarea) {
            notesTextarea.value = savedNotes;
            this.roadmapState.notes = savedNotes;
        }
    }

    loadSavedData() {
        const savedData = localStorage.getItem('forensicRoadmapData');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.roadmapState.stepObservations = data.stepObservations || {};
                this.roadmapState.stepIOCs = data.stepIOCs || {};
            } catch (e) {
                console.warn('Could not load saved roadmap data:', e);
            }
        }
    }

    saveData() {
        const dataToSave = {
            stepObservations: this.roadmapState.stepObservations,
            stepIOCs: this.roadmapState.stepIOCs,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('forensicRoadmapData', JSON.stringify(dataToSave));
    }

    exportNotes() {
        const notes = this.roadmapState.notes || document.getElementById('forensicNotes')?.value || '';
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `forensic-analysis-report-${timestamp}.txt`;
        
        let content = `FORENSIC ANALYSIS REPORT
Generated: ${new Date().toLocaleString()}
Analysis Progress: ${document.getElementById('progressText')?.textContent || 'Unknown'}

=== EXECUTIVE SUMMARY ===
${notes}

=== COMPLETED ANALYSIS STEPS ===
${Array.from(this.roadmapState.completedNodes).map(id => {
    const node = forensicsRoadmap.nodes.find(n => n.id === id);
    return node ? `- ${node.title}: ${node.description}` : `- ${id}`;
}).join('\n')}

=== STEP-BY-STEP OBSERVATIONS ===
`;

        // Add observations for each step
        Object.entries(this.roadmapState.stepObservations).forEach(([stepId, observations]) => {
            if (observations && observations.trim()) {
                const node = forensicsRoadmap.nodes.find(n => n.id === stepId);
                const stepName = node ? node.title : stepId;
                content += `\n--- ${stepName} ---\n${observations}\n`;
            }
        });

        content += `\n=== INDICATORS OF COMPROMISE (IOCs) ===\n`;
        
        // Add IOCs organized by category
        const allIOCs = {};
        Object.entries(this.roadmapState.stepIOCs).forEach(([stepId, iocs]) => {
            if (iocs && iocs.length > 0) {
                const node = forensicsRoadmap.nodes.find(n => n.id === stepId);
                const stepName = node ? node.title : stepId;
                
                iocs.forEach(ioc => {
                    if (!allIOCs[ioc.category]) {
                        allIOCs[ioc.category] = [];
                    }
                    allIOCs[ioc.category].push({
                        step: stepName,
                        data: ioc.data,
                        notes: ioc.notes,
                        timestamp: ioc.timestamp
                    });
                });
            }
        });

        Object.entries(allIOCs).forEach(([category, iocs]) => {
            const categoryName = forensicsRoadmap.iocCategories[category]?.name || category;
            content += `\n--- ${categoryName} ---\n`;
            
            iocs.forEach((ioc, index) => {
                content += `\nIOC #${index + 1} (Found in: ${ioc.step})\n`;
                Object.entries(ioc.data).forEach(([field, value]) => {
                    if (value && value.trim()) {
                        content += `  ${field}: ${value}\n`;
                    }
                });
                if (ioc.notes && ioc.notes.trim()) {
                    content += `  Notes: ${ioc.notes}\n`;
                }
                content += `  Timestamp: ${new Date(ioc.timestamp).toLocaleString()}\n`;
            });
        });

        // Add summary statistics
        const totalIOCs = Object.values(allIOCs).reduce((sum, categoryIOCs) => sum + categoryIOCs.length, 0);
        content += `\n=== ANALYSIS STATISTICS ===
Total Steps Completed: ${this.roadmapState.completedNodes.size}
Total IOCs Identified: ${totalIOCs}
Analysis Duration: ${this.getAnalysisDuration()}
IOC Categories Found: ${Object.keys(allIOCs).length}

Report generated by Memory Forensics Helper v1.0
Developed by Kaliheker (https://kaliheker.tech) - Digital Forensics & Cybersecurity Tools
Analysis completed on ${new Date().toLocaleDateString()}
`;

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    getAnalysisDuration() {
        const savedData = localStorage.getItem('forensicRoadmapData');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                if (data.timestamp) {
                    const start = new Date(data.timestamp);
                    const now = new Date();
                    const diffMs = now - start;
                    const diffMins = Math.floor(diffMs / 60000);
                    const diffHours = Math.floor(diffMins / 60);
                    
                    if (diffHours > 0) {
                        return `${diffHours}h ${diffMins % 60}m`;
                    } else {
                        return `${diffMins}m`;
                    }
                }
            } catch (e) {
                // Ignore parsing errors
            }
        }
        return 'Unknown';
    }

    exportMarkdown() {
        const notes = this.roadmapState.notes || document.getElementById('forensicNotes')?.value || '';
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `forensic-analysis-report-${timestamp}.md`;
        const currentDate = new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        const currentTime = new Date().toLocaleTimeString('en-US');
        
        let content = `# 🔍 Memory Forensics Analysis Report

**Generated:** ${currentDate} at ${currentTime}  
**Analysis Progress:** ${document.getElementById('progressText')?.textContent || 'Unknown'}  
**Volatility Version:** ${this.roadmapState.volatilityVersion.toUpperCase()}  
**Analysis Duration:** ${this.getAnalysisDuration()}  

---

## 📋 Executive Summary

${notes || '*No executive summary provided.*'}

---

## 🎯 Analysis Overview

| Metric | Value |
|--------|--------|
| **Total Steps Completed** | ${this.roadmapState.completedNodes.size} |
| **Total IOCs Identified** | ${this.getTotalIOCCount()} |
| **Analysis Duration** | ${this.getAnalysisDuration()} |
| **IOC Categories Found** | ${this.getIOCCategoryCount()} |
| **Steps with Observations** | ${this.getStepsWithObservations().length} |

---

## 🔍 Detailed Analysis Steps

`;

        // Add completed steps with observations
        const completedSteps = Array.from(this.roadmapState.completedNodes)
            .map(id => forensicsRoadmap.nodes.find(n => n.id === id))
            .filter(node => node)
            .sort((a, b) => a.title.localeCompare(b.title));

        completedSteps.forEach(step => {
            content += `### 🔧 ${step.title}\n\n`;
            content += `**Description:** ${step.description}\n\n`;
            
            // Add command if available
            if (step.commands && step.commands[this.roadmapState.volatilityVersion]) {
                content += `**Command:**\n\`\`\`bash\n${step.commands[this.roadmapState.volatilityVersion]}\n\`\`\`\n\n`;
            }
            
            // Add observations
            const observations = this.roadmapState.stepObservations[step.id];
            if (observations && observations.trim()) {
                content += `**🔍 Observations:**\n\n${observations}\n\n`;
            }
            
            // Add IOCs for this step
            const stepIOCs = this.roadmapState.stepIOCs[step.id];
            if (stepIOCs && stepIOCs.length > 0) {
                content += `**⚠️ Indicators of Compromise:**\n\n`;
                stepIOCs.forEach((ioc, index) => {
                    const categoryName = forensicsRoadmap.iocCategories[ioc.category]?.name || ioc.category;
                    const categoryIcon = this.getCategoryEmoji(ioc.category);
                    
                    content += `#### ${categoryIcon} ${categoryName} #${index + 1}\n\n`;
                    
                    // Create table for IOC data
                    const nonEmptyData = Object.entries(ioc.data).filter(([key, value]) => value && value.trim());
                    if (nonEmptyData.length > 0) {
                        content += `| Field | Value |\n|-------|-------|\n`;
                        nonEmptyData.forEach(([field, value]) => {
                            content += `| **${field}** | \`${value}\` |\n`;
                        });
                        content += `\n`;
                    }
                    
                    if (ioc.notes && ioc.notes.trim()) {
                        content += `**Notes:** ${ioc.notes}\n\n`;
                    }
                    
                    content += `**Timestamp:** ${new Date(ioc.timestamp).toLocaleString()}\n\n`;
                });
            }
            
            content += `---\n\n`;
        });

        // Add IOC Summary by Category
        const allIOCs = this.getAllIOCsByCategory();
        if (Object.keys(allIOCs).length > 0) {
            content += `## 🚨 IOC Summary by Category\n\n`;
            
            Object.entries(allIOCs).forEach(([category, iocs]) => {
                const categoryName = forensicsRoadmap.iocCategories[category]?.name || category;
                const categoryIcon = this.getCategoryEmoji(category);
                
                content += `### ${categoryIcon} ${categoryName} (${iocs.length})\n\n`;
                
                // Create summary table
                const sampleFields = forensicsRoadmap.iocCategories[category]?.fields || [];
                const keyField = sampleFields[0] || 'Value';
                
                content += `| ${keyField} | Step | Timestamp |\n`;
                content += `|${'-'.repeat(keyField.length + 2)}|------|-----------|\n`;
                
                iocs.forEach(ioc => {
                    const keyValue = ioc.data[keyField] || 'N/A';
                    const stepName = ioc.step;
                    const timestamp = new Date(ioc.timestamp).toLocaleDateString();
                    content += `| \`${keyValue}\` | ${stepName} | ${timestamp} |\n`;
                });
                
                content += `\n`;
            });
        }

        // Add Analysis Timeline
        content += `## ⏰ Analysis Timeline\n\n`;
        const sortedSteps = Array.from(this.roadmapState.completedNodes)
            .map(id => {
                const node = forensicsRoadmap.nodes.find(n => n.id === id);
                const stepIOCs = this.roadmapState.stepIOCs[id] || [];
                const hasObservations = this.roadmapState.stepObservations[id] && this.roadmapState.stepObservations[id].trim();
                return {
                    node,
                    iocCount: stepIOCs.length,
                    hasObservations
                };
            })
            .filter(item => item.node);

        content += `| Step | Status | IOCs | Observations |\n`;
        content += `|------|--------|------|-------------|\n`;
        
        sortedSteps.forEach(({ node, iocCount, hasObservations }) => {
            const status = '✅ Complete';
            const iocStatus = iocCount > 0 ? `⚠️ ${iocCount}` : '✅ None';
            const obsStatus = hasObservations ? '📝 Yes' : '➖ None';
            content += `| **${node.title}** | ${status} | ${iocStatus} | ${obsStatus} |\n`;
        });

        content += `\n---\n\n`;

        // Add Recommendations
        content += `## 💡 Recommendations\n\n`;
        const totalIOCs = this.getTotalIOCCount();
        
        if (totalIOCs === 0) {
            content += `- ✅ **No indicators of compromise were identified during this analysis**\n`;
            content += `- 📋 **Continue monitoring** system for any unusual activity\n`;
            content += `- 🔄 **Regular analysis** recommended based on organizational policy\n\n`;
        } else {
            content += `- 🚨 **${totalIOCs} indicators of compromise identified** - immediate action required\n`;
            content += `- 🔍 **Review all identified IOCs** with threat intelligence sources\n`;
            content += `- 🛡️ **Implement containment measures** for affected systems\n`;
            content += `- 📊 **Conduct additional analysis** on related systems and timeframes\n`;
            content += `- 📝 **Document incident response actions** taken\n\n`;
        }

        // Add Appendix
        content += `## 📚 Appendix\n\n`;
        content += `### Analysis Methodology\n\n`;
        content += `This analysis was conducted using the **Memory Forensics Helper** tool following a structured black-box memory forensics workflow. The analysis methodology includes:\n\n`;
        content += `1. **System Identification** - OS profiling and basic system information\n`;
        content += `2. **Process Analysis** - Running and hidden process enumeration\n`;
        content += `3. **Malware Detection** - Code injection and malicious artifact identification\n`;
        content += `4. **Network Analysis** - Connection and communication analysis\n`;
        content += `5. **Registry Analysis** - Persistence mechanism identification\n`;
        content += `6. **File System Analysis** - File artifact and timeline analysis\n`;
        content += `7. **Documentation** - Systematic IOC and observation recording\n\n`;

        content += `### Tools Used\n\n`;
        content += `- **Volatility ${this.roadmapState.volatilityVersion.replace('vol', '')}** - Memory forensics framework\n`;
        content += `- **Memory Forensics Helper** - Analysis workflow and documentation tool\n\n`;

        content += `### Quality Assurance\n\n`;
        content += `- All analysis steps were documented with observations\n`;
        content += `- IOCs were categorized using structured taxonomy\n`;
        content += `- Commands and outputs were systematically recorded\n`;
        content += `- Analysis timeline was maintained throughout the process\n\n`;

        content += `---\n\n`;
        content += `*Report generated by Memory Forensics Helper v1.0*  \n`;
        content += `*Developed by [Kaliheker](https://kaliheker.tech) - Digital Forensics & Cybersecurity Tools*  \n`;
        content += `*Analysis completed on ${currentDate}*\n`;

        // Create and download the file
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    getCategoryEmoji(category) {
        const emojis = {
            'file': '📁',
            'process': '⚙️',
            'network': '🌐',
            'registry': '🗄️',
            'memory': '🧠',
            'user': '👤',
            'malware': '🦠',
            'other': '⚠️'
        };
        return emojis[category] || '📌';
    }

    getAllIOCsByCategory() {
        const allIOCs = {};
        Object.entries(this.roadmapState.stepIOCs).forEach(([stepId, iocs]) => {
            if (iocs && iocs.length > 0) {
                const node = forensicsRoadmap.nodes.find(n => n.id === stepId);
                const stepName = node ? node.title : stepId;
                
                iocs.forEach(ioc => {
                    if (!allIOCs[ioc.category]) {
                        allIOCs[ioc.category] = [];
                    }
                    allIOCs[ioc.category].push({
                        step: stepName,
                        data: ioc.data,
                        notes: ioc.notes,
                        timestamp: ioc.timestamp
                    });
                });
            }
        });
        return allIOCs;
    }

    getTotalIOCCount() {
        return Object.values(this.roadmapState.stepIOCs).reduce((sum, iocs) => sum + (iocs ? iocs.length : 0), 0);
    }

    getIOCCategoryCount() {
        const categories = new Set();
        Object.values(this.roadmapState.stepIOCs).forEach(iocs => {
            if (iocs) {
                iocs.forEach(ioc => categories.add(ioc.category));
            }
        });
        return categories.size;
    }

    getStepsWithObservations() {
        return Object.entries(this.roadmapState.stepObservations).filter(([id, obs]) => obs && obs.trim()).map(([id]) => id);
    }

    showExportSuccess(buttonId) {
        const button = document.getElementById(buttonId);
        if (button) {
            const originalContent = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check mr-1"></i>Exported!';
            button.classList.add('export-success');
            
            setTimeout(() => {
                button.innerHTML = originalContent;
                button.classList.remove('export-success');
            }, 2000);
        }
    }

    copyText(text) {
        navigator.clipboard.writeText(text).then(() => {
            // Show temporary success message
            const button = event.target.closest('button');
            const originalContent = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check mr-1"></i>Copied!';
            button.classList.add('bg-green-600');
            
            setTimeout(() => {
                button.innerHTML = originalContent;
                button.classList.remove('bg-green-600');
            }, 2000);
        });
    }

    getCommandDifferences(vol2Id, vol3Id) {
        const differences = {
            'imageinfo': 'Vol3 provides more detailed system info without requiring profile specification',
            'pslist': 'Vol3 output includes additional fields like Wow64 and improved timestamp handling',
            'dlllist': 'Vol3 includes file output field and better load time tracking',
            'handles': 'Vol3 provides more detailed handle access information',
            'malfind': 'Vol3 includes protection details and private memory information',
            'netscan': 'Vol3 provides more consistent network connection enumeration',
            'filescan': 'Vol3 has improved file object detection and cleaner output format',
            'dumpfiles': 'Vol3 uses different parameter structure (-o for output directory)',
            'hivelist': 'Vol3 moved to windows.registry namespace with enhanced output',
            'printkey': 'Vol3 uses --key parameter instead of -K',
            'hashdump': 'Vol3 provides more reliable hash extraction',
            'yarascan': 'Vol3 vadyarascan focuses on VAD scanning with improved rule handling'
        };
        
        return differences[vol2Id] || 'Enhanced functionality and improved output format in Vol3';
    }

    showCommandDetails(commandId) {
        const commands = volatilityCommands[this.currentTab] || [];
        const command = commands.find(cmd => cmd.id === commandId);
        
        if (!command) return;

        const modal = document.getElementById('commandModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');

        modalTitle.textContent = command.name;
        
        modalContent.innerHTML = `
            <div class="space-y-6">
                <!-- Command Overview -->
                <div class="bg-gray-50 rounded-lg p-4">
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">
                        <i class="fas fa-info-circle text-blue-500 mr-2"></i>
                        Description
                    </h4>
                    <p class="text-gray-700">${command.description}</p>
                </div>

                <!-- Syntax -->
                <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-3">
                        <i class="fas fa-terminal text-green-500 mr-2"></i>
                        Syntax
                    </h4>
                    <div class="syntax-highlight">
                        <code>${command.syntax}</code>
                    </div>
                </div>

                <!-- Use Case -->
                <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-3">
                        <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                        Use Case
                    </h4>
                    <p class="text-gray-700 bg-yellow-50 p-4 rounded-lg">${command.useCase}</p>
                </div>

                <!-- Expected Output -->
                <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-3">
                        <i class="fas fa-list-alt text-purple-500 mr-2"></i>
                        Expected Output
                    </h4>
                    <p class="text-gray-700 bg-purple-50 p-4 rounded-lg">${command.output}</p>
                </div>

                <!-- Suspicious Indicators -->
                <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-3">
                        <i class="fas fa-exclamation-triangle text-red-500 mr-2"></i>
                        What to Look For (Suspicious Indicators)
                    </h4>
                    <div class="bg-red-50 rounded-lg p-4">
                        <ul class="space-y-2">
                            ${command.suspicious.map(indicator => `
                                <li class="flex items-start">
                                    <i class="fas fa-chevron-right text-red-500 mr-2 mt-1 text-xs"></i>
                                    <span class="text-gray-700">${indicator}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <!-- Analysis Tips -->
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4">
                    <h4 class="text-lg font-semibold text-blue-900 mb-2">
                        <i class="fas fa-user-graduate text-blue-600 mr-2"></i>
                        Analysis Tips
                    </h4>
                    <ul class="text-blue-800 text-sm space-y-1">
                        ${this.getAnalysisTips(command.category).map(tip => `
                            <li>• ${tip}</li>
                        `).join('')}
                    </ul>
                </div>

                <!-- Category and Version Info -->
                <div class="flex justify-between items-center pt-4 border-t border-gray-200">
                    <div class="flex items-center space-x-4">
                        <span class="px-3 py-1 ${this.getCategoryColor(command.category)} rounded-full text-sm font-medium">
                            ${command.category}
                        </span>
                        <span class="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                            ${this.currentTab === 'vol2' ? 'Volatility 2' : 'Volatility 3'}
                        </span>
                    </div>
                    <button onclick="app.copyCommandSyntax('${command.syntax}')" 
                            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        <i class="fas fa-copy mr-2"></i>Copy Syntax
                    </button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    closeModal() {
        document.getElementById('commandModal').classList.add('hidden');
    }

    copyCommandSyntax(syntax) {
        navigator.clipboard.writeText(syntax).then(() => {
            // Show temporary success message
            const button = event.target.closest('button');
            const originalContent = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check mr-2"></i>Copied!';
            button.classList.add('bg-green-600');
            
            setTimeout(() => {
                button.innerHTML = originalContent;
                button.classList.remove('bg-green-600');
            }, 2000);
        });
    }

    getCategoryIcon(category) {
        const icons = {
            'system': '<i class="fas fa-cogs text-blue-500"></i>',
            'process': '<i class="fas fa-tasks text-green-500"></i>',
            'network': '<i class="fas fa-network-wired text-purple-500"></i>',
            'memory': '<i class="fas fa-memory text-red-500"></i>',
            'registry': '<i class="fas fa-database text-yellow-500"></i>',
            'file': '<i class="fas fa-file-alt text-indigo-500"></i>',
            'malware': '<i class="fas fa-virus text-red-600"></i>',
            'timeline': '<i class="fas fa-clock text-gray-500"></i>'
        };
        return icons[category] || '<i class="fas fa-command text-gray-500"></i>';
    }

    getCategoryColor(category) {
        const colors = {
            'system': 'bg-blue-100 text-blue-800',
            'process': 'bg-green-100 text-green-800',
            'network': 'bg-purple-100 text-purple-800',
            'memory': 'bg-red-100 text-red-800',
            'registry': 'bg-yellow-100 text-yellow-800',
            'file': 'bg-indigo-100 text-indigo-800',
            'malware': 'bg-red-200 text-red-900',
            'timeline': 'bg-gray-100 text-gray-800'
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    }

    getAnalysisTips(category) {
        const tips = {
            'system': [
                'Always verify system information consistency across multiple plugins',
                'Compare boot time with process creation times for timeline analysis',
                'Check for signs of system time manipulation or clock skewing'
            ],
            'process': [
                'Cross-reference process lists from multiple plugins to detect hiding',
                'Pay attention to parent-child relationships and spawning patterns',
                'Analyze command line arguments for encoded or suspicious content',
                'Check process creation times against expected system behavior'
            ],
            'network': [
                'Correlate network connections with process information',
                'Look for connections to known malicious infrastructure',
                'Check for unusual ports or protocols being used',
                'Identify processes making unexpected network connections'
            ],
            'memory': [
                'Look for executable code in non-executable memory regions',
                'Check for signs of code injection or process hollowing',
                'Analyze memory protection flags for anomalies',
                'Search for known malware signatures in memory'
            ],
            'registry': [
                'Focus on common persistence locations (Run keys, Services)',
                'Check for recently modified registry keys',
                'Look for suspicious service installations or modifications',
                'Analyze user profile information for anomalies'
            ],
            'file': [
                'Check file timestamps for signs of timestomping',
                'Look for files in unusual locations (temp directories)',
                'Analyze recently accessed or modified files',
                'Search for known malware file signatures'
            ],
            'malware': [
                'Use multiple detection methods for comprehensive coverage',
                'Update YARA rules regularly for latest threat signatures',
                'Look for packing or obfuscation techniques',
                'Analyze code injection and process manipulation techniques'
            ],
            'timeline': [
                'Create comprehensive timelines from multiple data sources',
                'Look for time gaps that might indicate evidence tampering',
                'Correlate events across different system components',
                'Focus on the initial infection vector and lateral movement'
            ]
        };
        return tips[category] || [
            'Document all findings thoroughly',
            'Use multiple analysis techniques for validation',
            'Maintain chain of custody for evidence'
        ];
    }

    highlightText(text) {
        if (!this.searchTerm) return text;
        
        const regex = new RegExp(`(${this.searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        return text.replace(regex, '<span class="search-highlight">$1</span>');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new MemoryForensicsApp();
});

// Add keyboard shortcut hints
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === '?') {
        e.preventDefault();
        alert(`Keyboard Shortcuts:
        
Ctrl/Cmd + K - Focus search
Escape - Close modal
Ctrl/Cmd + Shift + ? - Show this help

Search Tips:
- Search across command names, descriptions, use cases, and outputs
- Use category filter to narrow down results
- Click on any command card for detailed information`);
    }
});
