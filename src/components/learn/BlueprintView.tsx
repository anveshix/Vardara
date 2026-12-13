import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Workflow, 
  Layers, 
  Cpu, 
  Sparkles, 
  Search, 
  Zap, 
  Download, 
  Sliders, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  CheckCircle2, 
  Info, 
  RefreshCw,
  Compass,
  FileCode
} from 'lucide-react';

interface ComponentNode {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  width: number;
  height: number;
  specs: string[];
  connections: string[]; // IDs of connected nodes
  color?: string;
}

interface BlueprintData {
  title: string;
  subject: string;
  type: string;
  description: string;
  nodes: ComponentNode[];
  signals: { from: string; to: string; label: string }[];
}

const SAMPLE_BLUEPRINTS: Record<string, BlueprintData> = {
  'Supply Chain & Markets': {
    title: 'Global Supply Chain & Market Flow Architecture',
    subject: 'Business, Commerce & Economics',
    type: 'Economic & Supply Flow Schematic',
    description: 'Complete supply chain network mapping raw material sourcing, production nodes, distribution hubs, and market price equilibrium.',
    nodes: [
      { id: 'raw', name: 'Raw Material Supplier Base', category: 'Sourcing Ingress', x: 60, y: 180, width: 170, height: 70, specs: ['Tier-1 Suppliers: 12', 'Material Lead Time: 5 days', 'ESG Certified'], connections: ['mfg'], color: '#059669' },
      { id: 'mfg', name: 'Automated Manufacturing Hub', category: 'Production Core', x: 270, y: 180, width: 180, height: 70, specs: ['Capacity: 50k units/mo', 'OEE Rating: 88.5%', 'Quality Control: 6-Sigma'], connections: ['dist', 'mkt'], color: '#4338CA' },
      { id: 'dist', name: 'Global Logistics & Fulfillment', category: 'Distribution', x: 490, y: 180, width: 180, height: 70, specs: ['Warehouses: 6 Regional', 'Last-Mile SLA: 24-48h', 'Transit Loss: <0.02%'], connections: ['mkt'], color: '#7C3AED' },
      { id: 'mkt', name: 'Market Price & Demand Stage', category: 'Market Equilibrium', x: 710, y: 150, width: 180, height: 110, specs: ['Price Elasticity: -1.2', 'Demand Index: High', 'Inventory Buffer: 14 Days', 'Competitor Pressure: Med'], connections: ['cons'], color: '#D97706' },
      { id: 'cons', name: 'End Consumer Market & Feedback', category: 'Revenue Egress', x: 920, y: 180, width: 160, height: 70, specs: ['CSAT Score: 4.8 / 5', 'Net Margin Yield: 24%'], connections: [], color: '#EA580C' },
      { id: 'gov', name: 'Regulatory & Tariff Compliance', category: 'Governance', x: 270, y: 310, width: 400, height: 50, specs: ['Trade Tariff Index: Compliant', 'Customs Clearance: Express'], connections: [], color: '#4B5563' },
    ],
    signals: [
      { from: 'raw', to: 'mfg', label: 'Raw Material Transit' },
      { from: 'mfg', to: 'dist', label: 'Finished Wholesale Inventory' },
      { from: 'dist', to: 'mkt', label: 'Retail Fulfillment Stream' },
      { from: 'mkt', to: 'cons', label: 'Consumer Purchase Volume' },
    ]
  },
  'Active Communication': {
    title: 'Active Listening & Conflict Resolution Framework',
    subject: 'Soft Skills & Psychology',
    type: 'Behavioral Flow Schematic',
    description: 'Interpersonal psychological framework for intent decoding, emotional EQ evaluation, empathetic reflection, and conflict de-escalation.',
    nodes: [
      { id: 'sender', name: 'Message Sender & Intent', category: 'Initial Signal', x: 60, y: 180, width: 160, height: 70, specs: ['Verbal & Non-Verbal', 'Emotional Tone: Active', 'Contextual Framing'], connections: ['listener'], color: '#2563EB' },
      { id: 'listener', name: 'Active Listener & Decoder', category: 'Cognitive Core', x: 260, y: 180, width: 180, height: 70, specs: ['Cognitive Bias Filter: Off', 'Focus Level: 100%', 'Noise Reduction'], connections: ['eq'], color: '#059669' },
      { id: 'eq', name: 'Emotional EQ & Empathy Hub', category: 'Empathy Processor', x: 480, y: 150, width: 180, height: 110, specs: ['Perspective Taking: High', 'Psychological Safety', 'Validation Readiness', 'De-escalation Mode'], connections: ['reflect', 'align'], color: '#7C3AED' },
      { id: 'reflect', name: 'Reflective Mirroring Node', category: 'Feedback Loop', x: 480, y: 310, width: 180, height: 60, specs: ['Paraphrasing Intent', 'Verification Check'], connections: ['listener'], color: '#0891B2' },
      { id: 'align', name: 'Constructive Alignment Output', category: 'Consensus Egress', x: 700, y: 180, width: 180, height: 70, specs: ['Shared Understanding: 95%', 'Win-Win Action Plan'], connections: ['out'], color: '#EA580C' },
      { id: 'out', name: 'Trust & Long-Term Relationship', category: 'Sustained Value', x: 910, y: 180, width: 160, height: 70, specs: ['Trust Index: Reinforced', 'Conflict Resolved'], connections: [], color: '#DB2777' },
    ],
    signals: [
      { from: 'sender', to: 'listener', label: 'Encoded Message Signal' },
      { from: 'listener', to: 'eq', label: 'Decoded Sentiment' },
      { from: 'eq', to: 'reflect', label: 'Empathy Paraphrase' },
      { from: 'eq', to: 'align', label: 'Collaborative Action Drive' },
      { from: 'align', to: 'out', label: 'Mutual Consensus' },
    ]
  },
  'Electric Circuit': {
    title: 'Precision Microcontroller & Power Regulation Circuit',
    subject: 'Electric Circuits & Electronics',
    type: 'Electrical Schematic',
    description: 'Complete DC regulated power supply and microcontroller PWM feedback loop schematic.',
    nodes: [
      { id: 'pwr', name: '12V DC Power Input', category: 'Power Source', x: 60, y: 180, width: 140, height: 70, specs: ['12V DC ±5%', 'Max Current: 3A', 'Reverse Polarity Prot.'], connections: ['reg'], color: '#EA580C' },
      { id: 'reg', name: 'Voltage Regulator (LM7805)', category: 'Power IC', x: 260, y: 180, width: 160, height: 70, specs: ['Vout: 5.0V DC', 'Max Ripple: 10mV', 'Thermal Shutdown'], connections: ['cap', 'mcu'], color: '#D97706' },
      { id: 'cap', name: 'Smoothing Capacitor Array', category: 'Passive', x: 260, y: 310, width: 160, height: 60, specs: ['Capacitance: 470µF', 'Rating: 25V', 'ESR: <0.1Ω'], connections: ['gnd'], color: '#059669' },
      { id: 'mcu', name: 'MCU (ATmega328P)', category: 'Microcontroller', x: 480, y: 150, width: 170, height: 110, specs: ['Clock: 16 MHz', 'VCC: 5.0V', 'GPIO: 14 Pins', 'ADC: 10-bit'], connections: ['sensor', 'driver'], color: '#4338CA' },
      { id: 'sensor', name: 'Analog Temp Sensor', category: 'Sensor Transducer', x: 480, y: 310, width: 170, height: 60, specs: ['Output: 10mV/°C', 'Range: -40°C to +125°C'], connections: ['mcu'], color: '#0284C7' },
      { id: 'driver', name: 'MOSFET Gate Driver', category: 'Actuator Interface', x: 710, y: 180, width: 160, height: 70, specs: ['Gate Voltage: 10V', 'Switching: 100kHz', 'Logic Level 3.3V/5V'], connections: ['motor'], color: '#7C3AED' },
      { id: 'motor', name: 'Brushless DC Motor Load', category: 'Output Actuator', x: 920, y: 180, width: 150, height: 70, specs: ['RPM: 8,000', 'Phase Current: 1.8A'], connections: [], color: '#DB2777' },
      { id: 'gnd', name: 'Common System Ground Bus', category: 'Reference', x: 260, y: 410, width: 620, height: 40, specs: ['Star Ground topology', 'Z < 0.01Ω'], connections: [], color: '#4B5563' },
    ],
    signals: [
      { from: 'pwr', to: 'reg', label: '12V DC Unregulated' },
      { from: 'reg', to: 'mcu', label: '5V DC Regulated' },
      { from: 'sensor', to: 'mcu', label: 'Analog ADC Signal' },
      { from: 'mcu', to: 'driver', label: 'PWM Control Signal' },
      { from: 'driver', to: 'motor', label: 'High Current Phase Pulse' },
    ]
  },
  'Photosynthesis Cellular Engine': {
    title: 'Chloroplast Thylakoid Electron Transport Chain',
    subject: 'Cellular Biology & Bio-Energetics',
    type: 'Biological Process Schematic',
    description: 'Light-dependent reactions converting photonic radiation into ATP and NADPH bio-chemical energy.',
    nodes: [
      { id: 'ps2', name: 'Photosystem II (P680)', category: 'Protein Complex', x: 100, y: 200, width: 160, height: 80, specs: ['Photons Absorbed: 680nm', 'H₂O Water Splitting', 'O₂ Release Catalyst'], connections: ['pq'], color: '#059669' },
      { id: 'pq', name: 'Plastoquinone (PQ)', category: 'Electron Carrier', x: 310, y: 200, width: 140, height: 60, specs: ['Lipid Soluble', 'Proton Pump to Lumen'], connections: ['cyt'], color: '#D97706' },
      { id: 'cyt', name: 'Cytochrome b6f Complex', category: 'Transmembrane Complex', x: 490, y: 190, width: 180, height: 80, specs: ['H+ Translocation', 'Q-Cycle Engine'], connections: ['pc'], color: '#2563EB' },
      { id: 'pc', name: 'Plastocyanin (PC)', category: 'Copper Protein', x: 710, y: 200, width: 140, height: 60, specs: ['Single Electron Carrier', 'Lumen Transporter'], connections: ['ps1'], color: '#0891B2' },
      { id: 'ps1', name: 'Photosystem I (P700)', category: 'Protein Complex', x: 890, y: 190, width: 160, height: 80, specs: ['Photons Absorbed: 700nm', 'NADP+ Reductase Link'], connections: ['atp'], color: '#7C3AED' },
      { id: 'atp', name: 'ATP Synthase Motor (F0F1)', category: 'Enzyme Motor', x: 490, y: 340, width: 180, height: 80, specs: ['Proton Gradient Driven', 'ADP + Pi → ATP', 'Chemiosmosis Engine'], connections: [], color: '#4338CA' },
    ],
    signals: [
      { from: 'ps2', to: 'pq', label: 'High Energy e-' },
      { from: 'pq', to: 'cyt', label: 'Proton Translocation' },
      { from: 'cyt', to: 'pc', label: 'Reduced Copper e-' },
      { from: 'pc', to: 'ps1', label: 'Excitation Fill' },
      { from: 'cyt', to: 'atp', label: 'Proton Gradient (H+)' },
    ]
  },
  'Smartphone Hardware Stack': {
    title: 'Modern Mobile SoC & Sensor Architecture Blueprint',
    subject: 'Mobile Devices & Microarchitectures',
    type: 'System Hardware Architecture',
    description: 'Hardware inter-component bus system connecting Application Processor, Memory, Modems, and Display Matrix.',
    nodes: [
      { id: 'soc', name: 'Octa-Core Application Processor (SoC)', category: 'Core Compute', x: 420, y: 140, width: 220, height: 110, specs: ['3nm FinFET', 'Neural Engine: 38 TOPS', 'GPU: 6 Cores', 'Direct Memory Bus'], connections: ['ram', 'modem', 'disp', 'cam'], color: '#4338CA' },
      { id: 'ram', name: '12GB LPDDR5X RAM (PoP)', category: 'Volatile Memory', x: 170, y: 140, width: 180, height: 60, specs: ['Bandwidth: 8.5 Gbps', 'Sub-channel: 64-bit'], connections: ['soc'], color: '#2563EB' },
      { id: 'nand', name: '512GB UFS 4.0 Storage', category: 'Non-Volatile', x: 170, y: 230, width: 180, height: 60, specs: ['Read: 4200 MB/s', 'Write: 2800 MB/s'], connections: ['soc'], color: '#0891B2' },
      { id: 'disp', name: '120Hz LTPO OLED Controller', category: 'Display Subsystem', x: 710, y: 120, width: 180, height: 60, specs: ['Peak Nits: 2600', 'PWM Dimming: 2160Hz'], connections: [], color: '#059669' },
      { id: 'cam', name: 'Triple ISP Image Processor', category: 'Vision Subsystem', x: 710, y: 210, width: 180, height: 60, specs: ['50MP RAW Stream', 'Zero Shutter Lag'], connections: [], color: '#D97706' },
      { id: 'modem', name: '5G Sub-6 & mmWave Modem', category: 'Telecommunications', x: 420, y: 300, width: 220, height: 60, specs: ['Max Downlink: 10 Gbps', 'VoNR / Wi-Fi 7'], connections: ['rf'], color: '#7C3AED' },
      { id: 'rf', name: 'RF Front-End & Antenna Switch', category: 'Radio Frequency', x: 420, y: 390, width: 220, height: 50, specs: ['Multi-band PA', 'MIMO 4x4 Array'], connections: [], color: '#EA580C' },
    ],
    signals: [
      { from: 'ram', to: 'soc', label: '64-bit LPDDR Bus' },
      { from: 'soc', to: 'disp', label: 'MIPI DSI-2 Interface' },
      { from: 'soc', to: 'cam', label: 'MIPI CSI-2 4-lane' },
      { from: 'soc', to: 'modem', label: 'PCIe Gen 4' },
      { from: 'modem', to: 'rf', label: 'I/Q Baseband Signal' },
    ]
  }
};

function generateDomainBlueprint(query: string): BlueprintData {
  const cleanQuery = query.trim() || 'System Blueprint';
  const qLower = cleanQuery.toLowerCase();

  // 1. Business / Commerce / Economics / Finance
  if (/business|commerce|economic|finance|market|trade|accounting|management|strategy|capital|money|sales|tax|investment|supply|retail|revenue|profit|macro|micro/.test(qLower)) {
    return {
      title: `${cleanQuery} Flow & Market Architecture`,
      subject: cleanQuery,
      type: 'Economic & Business Schematic',
      description: `Structural business blueprint detailing resource allocation, capital flows, market dynamics, and operational value creation for ${cleanQuery}.`,
      nodes: [
        { id: 'b1', name: 'Capital & Resource Ingress', category: 'Inflow Stage', x: 70, y: 180, width: 170, height: 75, specs: ['Resource Inflow: High', 'Capital Cost: Variable', 'Regulatory Approved'], connections: ['b2'], color: '#059669' },
        { id: 'b2', name: 'Operational Value Core', category: 'Value Addition', x: 300, y: 150, width: 210, height: 100, specs: ['Margin Efficiency: 34%', 'Cycle Time: Optimized', 'Process Automation'], connections: ['b3', 'b4'], color: '#4338CA' },
        { id: 'b3', name: 'Market Demand & Elasticity Monitor', category: 'Market Dynamics', x: 570, y: 120, width: 200, height: 75, specs: ['Price Elasticity: Balanced', 'Demand Volatility: Medium', 'Competitor Index'], connections: ['b2'], color: '#D97706' },
        { id: 'b4', name: 'Distribution & Revenue Conversion', category: 'Outflow Engine', x: 570, y: 240, width: 200, height: 75, specs: ['Conversion Rate: 8.4%', 'ROI Yield: Positive', 'Customer Lifetime Value'], connections: ['b5'], color: '#EA580C' },
        { id: 'b5', name: 'Reinvested Profit & Equity Growth', category: 'Value Egress', x: 840, y: 180, width: 180, height: 75, specs: ['Retained Earnings: Growth', 'Shareholder Yield', 'Sustained Advantage'], connections: [], color: '#7C3AED' },
      ],
      signals: [
        { from: 'b1', to: 'b2', label: 'Capital & Input Alloc' },
        { from: 'b2', to: 'b3', label: 'Market Sentiment Sampling' },
        { from: 'b2', to: 'b4', label: 'Value Stream Output' },
        { from: 'b4', to: 'b5', label: 'Net Profit Reinvestment' },
      ]
    };
  }

  // 2. Biology / Medicine / Healthcare / Life Sciences
  if (/biology|bio|cell|organ|health|medical|dna|gene|ecosystem|brain|neuron|anatom|physio|pharma|patient|virus|plant|animal/.test(qLower)) {
    return {
      title: `${cleanQuery} Biological System Map`,
      subject: cleanQuery,
      type: 'Biological & Physiological Schematic',
      description: `Bio-energetic and anatomical schematic modeling molecular pathways, cellular receptors, and regulatory feedback for ${cleanQuery}.`,
      nodes: [
        { id: 'bio1', name: 'Cellular Receptor / Input Site', category: 'Bio-Receptor', x: 70, y: 180, width: 180, height: 75, specs: ['Affinity Level: High', 'Membrane Bound', 'Ligand Selective'], connections: ['bio2'], color: '#059669' },
        { id: 'bio2', name: 'Intracellular Processing Core', category: 'Enzymatic Complex', x: 310, y: 150, width: 210, height: 100, specs: ['Enzyme Catalyst: Active', 'ATP Consumption: 4 Mol', 'pH Optimum: 7.35'], connections: ['bio3', 'bio4'], color: '#7C3AED' },
        { id: 'bio3', name: 'Homeostatic Feedback Mechanism', category: 'Regulation', x: 580, y: 120, width: 200, height: 75, specs: ['Negative Feedback Loop', 'Hormonal Control', 'Sensory Sensitivity'], connections: ['bio2'], color: '#0891B2' },
        { id: 'bio4', name: 'Metabolic Product Transducer', category: 'Metabolic Egress', x: 580, y: 240, width: 200, height: 75, specs: ['Yield: High Efficiency', 'Transport Active', 'Substrate Specific'], connections: ['bio5'], color: '#D97706' },
        { id: 'bio5', name: 'Systemic Biological Output Stage', category: 'Target Tissue', x: 840, y: 180, width: 180, height: 75, specs: ['Physiological Response', 'Homeostasis Maintained'], connections: [], color: '#EA580C' },
      ],
      signals: [
        { from: 'bio1', to: 'bio2', label: 'Substrate Signal Ingress' },
        { from: 'bio2', to: 'bio3', label: 'Hormonal Signal Feedback' },
        { from: 'bio2', to: 'bio4', label: 'Catalyzed Pathway Vector' },
        { from: 'bio4', to: 'bio5', label: 'Bio-Chemical Effector' },
      ]
    };
  }

  // 3. Soft Skills / Psychology / Humanities / Leadership / Communication
  if (/skill|communication|lead|empathy|negotiat|conflict|psych|human|history|art|literat|team|ethic|listen|present|speech|social|talk|behavior/.test(qLower)) {
    return {
      title: `${cleanQuery} Interpersonal & Behavioral Pipeline`,
      subject: cleanQuery,
      type: 'Behavioral & Psychological Schematic',
      description: `Interactive interpersonal process framework mapping perception, active listening, emotional processing, and constructive alignment for ${cleanQuery}.`,
      nodes: [
        { id: 'ss1', name: 'Perceptual Signal & Context Ingress', category: 'Initial Contact', x: 70, y: 180, width: 180, height: 75, specs: ['Context Awareness: High', 'Non-Verbal Cues: Active', 'Bias Filter: Active'], connections: ['ss2'], color: '#2563EB' },
        { id: 'ss2', name: 'Cognitive & Emotional Processing Core', category: 'Emotional EQ', x: 310, y: 150, width: 210, height: 100, specs: ['Empathy Rating: High', 'Active Listening: Engaged', 'Psychological Safety'], connections: ['ss3', 'ss4'], color: '#059669' },
        { id: 'ss3', name: 'Perspective Alignment & EQ Check', category: 'Reflection', x: 580, y: 120, width: 200, height: 75, specs: ['Shared Understanding: 92%', 'Constructive Validation'], connections: ['ss2'], color: '#D97706' },
        { id: 'ss4', name: 'Constructive Response Synthesizer', category: 'Action Strategy', x: 580, y: 240, width: 200, height: 75, specs: ['Assertiveness: Balanced', 'De-escalation Active', 'Clarity Matched'], connections: ['ss5'], color: '#7C3AED' },
        { id: 'ss5', name: 'Mutual Alignment & Agreed Outcome', category: 'Consensus', x: 840, y: 180, width: 180, height: 75, specs: ['Win-Win Alignment', 'Trust Index: Reinforced'], connections: [], color: '#EA580C' },
      ],
      signals: [
        { from: 'ss1', to: 'ss2', label: 'Verbal & Non-Verbal Ingress' },
        { from: 'ss2', to: 'ss3', label: 'Empathy & Validation Loop' },
        { from: 'ss2', to: 'ss4', label: 'Strategic Action Prompt' },
        { from: 'ss4', to: 'ss5', label: 'Consensus Alignment' },
      ]
    };
  }

  // 4. Physical Sciences / Chemistry / Physics / Engineering
  if (/physics|chem|thermo|quantum|atom|molecule|force|gravity|energy|motion|math|algebra|calc|stat|equation|fluid|material/.test(qLower)) {
    return {
      title: `${cleanQuery} Physical & Energy System Diagram`,
      subject: cleanQuery,
      type: 'Physical Science & Chemical Schematic',
      description: `Quantitative schematic detailing energy dynamics, mass conservation, reaction vectors, and thermodynamic states for ${cleanQuery}.`,
      nodes: [
        { id: 'ps1', name: 'Energy & Mass Vector Ingress', category: 'System State In', x: 70, y: 180, width: 180, height: 75, specs: ['Potential Energy: Stored', 'Pressure: 1.0 atm', 'Temp: 298.15 K'], connections: ['ps2'], color: '#EA580C' },
        { id: 'ps2', name: 'Thermodynamic / Kinetic Core', category: 'Reaction Core', x: 310, y: 150, width: 210, height: 100, specs: ['Activation Energy: Lowered', 'Entropy ΔS: Positive', 'Equilibrium Constant: K_eq'], connections: ['ps3', 'ps4'], color: '#4338CA' },
        { id: 'ps3', name: 'Calorimetric & Work Sensor', category: 'State Monitor', x: 580, y: 120, width: 200, height: 75, specs: ['Heat Transfer ΔQ', 'Enthalpy Tracking', 'Precision < 0.1%'], connections: ['ps2'], color: '#0891B2' },
        { id: 'ps4', name: 'Mechanical / Chemical Output Stage', category: 'Conversion Stage', x: 580, y: 240, width: 200, height: 75, specs: ['Work Yield W_out', 'Efficiency: High', 'Dissipation Minimised'], connections: ['ps5'], color: '#059669' },
        { id: 'ps5', name: 'Equilibrium Product State', category: 'Final State', x: 840, y: 180, width: 180, height: 75, specs: ['System Energy Minimal', 'Stable Equilibrium'], connections: [], color: '#7C3AED' },
      ],
      signals: [
        { from: 'ps1', to: 'ps2', label: 'Mass & Energy Vector' },
        { from: 'ps2', to: 'ps3', label: 'Thermodynamic State Sampling' },
        { from: 'ps2', to: 'ps4', label: 'Kinetic Conversion Drive' },
        { from: 'ps4', to: 'ps5', label: 'Equilibrium State' },
      ]
    };
  }

  // 5. General Fallback (Technology, Systems, or Generic Subject)
  return {
    title: `Visual Blueprint: ${cleanQuery}`,
    subject: cleanQuery,
    type: 'System Functional Schematic',
    description: `Custom generated visual blueprint detailing structural node organization, interaction flow, and functional component specifications for ${cleanQuery}.`,
    nodes: [
      { id: 'g1', name: `${cleanQuery} Input Interface`, category: 'Primary Ingress', x: 70, y: 180, width: 180, height: 75, specs: ['Input Ingestion: Active', 'Validation: Passed', 'Protocol: Structured'], connections: ['g2'], color: '#4338CA' },
      { id: 'g2', name: 'Core Processing & Execution Node', category: 'Logic Core', x: 310, y: 150, width: 210, height: 100, specs: ['Parallel Execution', 'Sub-second Response', 'Error Resilience'], connections: ['g3', 'g4'], color: '#059669' },
      { id: 'g3', name: 'Telemetry & Quality Control Monitor', category: 'Diagnostics', x: 580, y: 120, width: 200, height: 75, specs: ['Closed Loop Feedback', 'Real-time Metrics', 'Quality Standard: High'], connections: ['g2'], color: '#D97706' },
      { id: 'g4', name: 'Output & Delivery Stage', category: 'Egress Stage', x: 580, y: 240, width: 200, height: 75, specs: ['Delivery Rate: Optimal', 'Active Transformation', 'Calibrated Output'], connections: ['g5'], color: '#EA580C' },
      { id: 'g5', name: 'Target Destination / End Outcome', category: 'End Receiver', x: 840, y: 180, width: 180, height: 75, specs: ['Verified Completion', 'Continuous Operation'], connections: [], color: '#7C3AED' },
    ],
    signals: [
      { from: 'g1', to: 'g2', label: 'Ingress Data / Signal' },
      { from: 'g2', to: 'g3', label: 'Quality Control Loop' },
      { from: 'g2', to: 'g4', label: 'Execution Command Drive' },
      { from: 'g4', to: 'g5', label: 'Final Delivered Outcome' },
    ]
  };
}

function resolveBlueprint(query?: string): BlueprintData {
  if (!query || !query.trim()) {
    return SAMPLE_BLUEPRINTS['Supply Chain & Markets'];
  }
  const cleanQuery = query.trim();
  const matchedKey = Object.keys(SAMPLE_BLUEPRINTS).find(k => 
    k.toLowerCase().includes(cleanQuery.toLowerCase()) || cleanQuery.toLowerCase().includes(k.toLowerCase())
  );
  if (matchedKey) {
    return SAMPLE_BLUEPRINTS[matchedKey];
  }
  return generateDomainBlueprint(cleanQuery);
}

export default function BlueprintView({ subjectQuery }: { subjectQuery?: string }) {
  const [query, setQuery] = useState(subjectQuery || '');
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintData>(() => resolveBlueprint(subjectQuery));
  const [selectedNode, setSelectedNode] = useState<ComponentNode | null>(() => {
    const bp = resolveBlueprint(subjectQuery);
    return bp.nodes[0] || null;
  });
  const [viewMode, setViewMode] = useState<'schematic' | 'layers' | 'pins' | 'raw'>('schematic');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customSpecNote, setCustomSpecNote] = useState('');

  // Sync when subjectQuery prop changes
  React.useEffect(() => {
    if (subjectQuery) {
      const bp = resolveBlueprint(subjectQuery);
      setQuery(subjectQuery);
      setActiveBlueprint(bp);
      setSelectedNode(bp.nodes[0] || null);
    }
  }, [subjectQuery]);

  const handleGenerateBlueprint = (newQuery: string) => {
    setIsGenerating(true);
    setQuery(newQuery);

    setTimeout(() => {
      const bp = resolveBlueprint(newQuery);
      setActiveBlueprint(bp);
      setSelectedNode(bp.nodes[0] || null);
      setIsGenerating(false);
    }, 400);
  };

  const handleExportBlueprintSVG = () => {
    const svgElement = document.getElementById('blueprint-canvas');
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeBlueprint.title.replace(/\s+/g, '_')}_Blueprint.svg`;
    link.click();
  };

  return (
    <div className="w-full flex flex-col space-y-4">
      
      {/* Search Header Bar */}
      <div className="bg-white p-4 rounded-3xl border border-linden shadow-xs flex flex-wrap items-center justify-between gap-3">
        
        {/* Left Title & Icon */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#3B3A82] text-white flex items-center justify-center shadow-md">
            <Workflow size={22} />
          </div>
          <div>
            <h2 className="font-caveat text-2xl font-bold text-pine leading-tight flex items-center gap-2">
              Blueprint Generator <span className="text-xs font-sans font-black bg-[#3B3A82]/10 text-[#3B3A82] px-2.5 py-0.5 rounded-full border border-[#3B3A82]/20 uppercase">Interactive CAD</span>
            </h2>
            <p className="text-xs font-semibold text-pine/70">Instant subject schematics, circuit diagrams, and system architecture blueprints</p>
          </div>
        </div>

        {/* Search Query Field */}
        <div className="flex-1 max-w-md min-w-[260px] flex items-center gap-2">
          <div className="relative w-full">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pine/50" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleGenerateBlueprint(query)}
              placeholder="e.g. Supply Chain, Active Communication, Photosynthesis, Electric Circuit..."
              className="w-full pl-9 pr-4 py-2 rounded-2xl text-xs font-bold bg-parchment/60 border border-linden focus:outline-none focus:ring-2 focus:ring-[#3B3A82] text-pine"
            />
          </div>
          <button
            onClick={() => handleGenerateBlueprint(query)}
            disabled={isGenerating}
            className="px-4 py-2 rounded-2xl bg-[#3B3A82] hover:bg-[#2E2D6A] text-white text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
            <span>Generate</span>
          </button>
        </div>
      </div>

      {/* Preset Subject Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold text-pine/80">
        <span className="text-pine/50 text-[11px] uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Compass size={13} className="text-[#3B3A82]" /> Quick Blueprints:
        </span>
        {Object.keys(SAMPLE_BLUEPRINTS).map(key => (
          <button
            key={key}
            onClick={() => handleGenerateBlueprint(key)}
            className={`px-3 py-1 rounded-xl transition-all cursor-pointer border whitespace-nowrap ${
              activeBlueprint.subject.toLowerCase().includes(key.toLowerCase())
                ? 'bg-[#3B3A82] text-white border-[#3B3A82] shadow-2xs'
                : 'bg-white text-pine hover:bg-parchment border-linden'
            }`}
          >
            {key}
          </button>
        ))}
        <button
          onClick={() => handleGenerateBlueprint('Full-Stack Cloud Microservices')}
          className="px-3 py-1 rounded-xl bg-white text-pine hover:bg-parchment border border-linden transition-all cursor-pointer whitespace-nowrap"
        >
          Cloud Microservices
        </button>
      </div>

      {/* Main Blueprint Canvas & Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left: Interactive Schematic Canvas */}
        <div className="lg:col-span-8 bg-[#0F172A] rounded-3xl p-4 border-2 border-slate-700 shadow-2xl flex flex-col justify-between relative overflow-hidden min-h-[520px]">
          
          {/* Blueprint Grid Overlay Background */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#38BDF8 1px, transparent 1px), radial-gradient(#38BDF8 1px, #0F172A 1px)',
              backgroundSize: '24px 24px',
              backgroundPosition: '0 0, 12px 12px'
            }}
          />

          {/* Canvas Top Bar Controls */}
          <div className="relative z-10 flex items-center justify-between bg-slate-900/90 backdrop-blur-md p-3 rounded-2xl border border-slate-700 mb-2">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 block">
                {activeBlueprint.type}
              </span>
              <h3 className="font-bold text-sm text-white">{activeBlueprint.title}</h3>
            </div>

            {/* View Mode Controls */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setViewMode('schematic')}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${viewMode === 'schematic' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                Schematic
              </button>
              <button
                onClick={() => setViewMode('layers')}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${viewMode === 'layers' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                Signal Flow
              </button>
              <button
                onClick={() => setViewMode('pins')}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${viewMode === 'pins' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                Pin Specs
              </button>

              <div className="h-4 w-px bg-slate-700 mx-1" />

              <button
                onClick={handleExportBlueprintSVG}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold transition-all cursor-pointer"
                title="Download SVG Vector Blueprint"
              >
                <Download size={15} />
              </button>
            </div>
          </div>

          {/* SVG Vector Blueprint Area */}
          <div className="relative z-10 flex-1 w-full overflow-auto flex items-center justify-center p-2">
            <svg
              id="blueprint-canvas"
              viewBox="0 0 1100 500"
              className="w-full h-full max-h-[440px] overflow-visible"
              style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease-out' }}
            >
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
                </marker>
                <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Signal Connection Lines */}
              {activeBlueprint.signals.map((sig, sIdx) => {
                const fromNode = activeBlueprint.nodes.find(n => n.id === sig.from);
                const toNode = activeBlueprint.nodes.find(n => n.id === sig.to);
                if (!fromNode || !toNode) return null;

                const x1 = fromNode.x + fromNode.width;
                const y1 = fromNode.y + fromNode.height / 2;
                const x2 = toNode.x;
                const y2 = toNode.y + toNode.height / 2;

                const midX = (x1 + x2) / 2;

                return (
                  <g key={sIdx}>
                    {/* Signal Bus Line */}
                    <path
                      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={viewMode === 'layers' ? '#EC4899' : '#38BDF8'}
                      strokeWidth="2.5"
                      strokeDasharray={viewMode === 'layers' ? '5 5' : 'none'}
                      markerEnd="url(#arrow)"
                      opacity="0.85"
                    />
                    {/* Signal Label Badge */}
                    <rect
                      x={midX - 50}
                      y={(y1 + y2) / 2 - 10}
                      width="100"
                      height="20"
                      rx="6"
                      fill="#0284C7"
                      opacity="0.9"
                    />
                    <text
                      x={midX}
                      y={(y1 + y2) / 2 + 3}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      className="font-mono text-[9px] font-bold pointer-events-none"
                    >
                      {sig.label}
                    </text>
                  </g>
                );
              })}

              {/* Component Nodes */}
              {activeBlueprint.nodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const nodeColor = node.color || '#38BDF8';

                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer transition-all hover:opacity-90"
                    transform={`translate(${node.x}, ${node.y})`}
                  >
                    {/* Component Card Box */}
                    <rect
                      width={node.width}
                      height={node.height}
                      rx="12"
                      fill={isSelected ? '#1E293B' : '#0F172A'}
                      stroke={isSelected ? '#38BDF8' : nodeColor}
                      strokeWidth={isSelected ? '3' : '2'}
                      filter={isSelected ? 'url(#cyan-glow)' : 'none'}
                    />

                    {/* Top Accent Stripe */}
                    <rect
                      width={node.width}
                      height="6"
                      rx="3"
                      fill={nodeColor}
                    />

                    {/* Component Header Category */}
                    <text
                      x="12"
                      y="20"
                      fill={nodeColor}
                      className="font-mono text-[9px] font-extrabold uppercase tracking-widest pointer-events-none"
                    >
                      {node.category}
                    </text>

                    {/* Component Name */}
                    <text
                      x="12"
                      y="38"
                      fill="#F8FAFC"
                      className="font-bold text-[12px] pointer-events-none"
                    >
                      {node.name.length > 20 ? node.name.substring(0, 18) + '..' : node.name}
                    </text>

                    {/* Key Spec Line Preview */}
                    {node.specs?.[0] && (
                      <text
                        x="12"
                        y="54"
                        fill="#94A3B8"
                        className="font-mono text-[9px] pointer-events-none"
                      >
                        • {node.specs[0]}
                      </text>
                    )}

                    {/* Terminal Pins (Left & Right) */}
                    <circle cx="0" cy={node.height / 2} r="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
                    <circle cx={node.width} cy={node.height / 2} r="4" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Blueprint Footer Status Bar */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-400 bg-slate-900/80 px-4 py-2 rounded-2xl border border-slate-800 mt-2">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <CheckCircle2 size={13} /> Grid Active • Scale 1:1 CAD Vector
            </span>
            <span>Nodes: {activeBlueprint.nodes.length} • Signals: {activeBlueprint.signals.length}</span>
          </div>

        </div>

        {/* Right: Component Inspector & Technical Specifications Panel */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-linden shadow-sm flex flex-col justify-between space-y-4">
          
          <div>
            <div className="flex items-center justify-between border-b border-linden pb-3 mb-3">
              <h3 className="font-bold text-base text-pine flex items-center gap-2">
                <Sliders size={18} className="text-[#3B3A82]" /> Component Inspector
              </h3>
              <span className="text-[10px] font-black uppercase tracking-wider text-pine/60 bg-parchment px-2 py-0.5 rounded-md border border-linden">
                Selected Node
              </span>
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                
                {/* Selected Node Card Header */}
                <div className="p-4 rounded-2xl bg-parchment border border-linden space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full text-white inline-block" style={{ backgroundColor: selectedNode.color || '#3B3A82' }}>
                    {selectedNode.category}
                  </span>
                  <h4 className="font-extrabold text-lg text-pine leading-snug">{selectedNode.name}</h4>
                  <p className="text-xs text-pine/70 font-mono">
                    CAD Pos: ({selectedNode.x}, {selectedNode.y}) • Dim: {selectedNode.width}x{selectedNode.height}
                  </p>
                </div>

                {/* Technical Specifications Specs List */}
                <div>
                  <h5 className="text-xs font-black uppercase tracking-wider text-pine/80 mb-2 flex items-center gap-1">
                    <Info size={13} className="text-[#3B3A82]" /> Technical Specifications
                  </h5>
                  <ul className="space-y-2">
                    {selectedNode.specs?.map((spec, i) => (
                      <li key={i} className="text-xs font-bold text-pine bg-white p-3 rounded-xl border border-linden/80 flex items-center justify-between shadow-2xs">
                        <span>{spec}</span>
                        <span className="w-2 h-2 rounded-full bg-[#3B3A82]" />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Custom Note / Annotation Field */}
                <div>
                  <label className="text-xs font-bold text-pine/70 block mb-1">Add Student Annotation Note</label>
                  <textarea
                    rows={2}
                    value={customSpecNote}
                    onChange={e => setCustomSpecNote(e.target.value)}
                    placeholder="e.g. Remember to check thermal tolerance during high current drive..."
                    className="w-full p-3 rounded-xl border border-linden text-xs font-medium text-pine bg-parchment/40 focus:outline-none focus:ring-2 focus:ring-[#3B3A82]"
                  />
                </div>

              </div>
            ) : (
              <div className="p-8 text-center text-pine/60 text-xs font-bold">
                Click any component in the visual blueprint to inspect technical specs and signal routing.
              </div>
            )}
          </div>

          {/* Quick Blueprint Summary */}
          <div className="p-4 rounded-2xl bg-[#3B3A82]/10 border border-[#3B3A82]/20 space-y-2">
            <h5 className="font-extrabold text-xs text-[#3B3A82] flex items-center gap-1.5">
              <Sparkles size={14} /> Subject Context
            </h5>
            <p className="text-xs text-pine/80 font-medium leading-relaxed">
              {activeBlueprint.description}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
