// Edit this file when verified CV, certificate, project and social links are available.
export const profile = {
  name: 'Ryan Kibariki', location: 'Nairobi, Kenya', email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  github: '', linkedin: '', whatsapp: '', photograph: '', cv: '/Ryan-Kibariki-Profile.pdf',
  cvIsDraft: true,
};
export const expertise = [
 {name:'IT Support',icon:'monitor',items:['Windows troubleshooting','Hardware maintenance','Software installation','Remote technical support','IT asset management','Technical documentation']},
 {name:'Networking',icon:'network',items:['TCP/IP','IPv4 & IPv6','Routing & switching','VLANs','Cisco Packet Tracer','Network troubleshooting','SSH configuration']},
 {name:'Cybersecurity',icon:'shield',items:['Kali Linux','Nmap','Wireshark','Ethical hacking fundamentals','Network security','Vulnerability assessment fundamentals','OSINT']},
 {name:'Cloud & Virtualization',icon:'cloud',items:['VirtualBox','Linux','Windows','Google Cloud fundamentals','Virtual machines']},
 {name:'Productivity & Development',icon:'code',items:['Microsoft Office','Google Workspace','Git & GitHub','Software development fundamentals']},
];
export const projects = [
 {id:'netshield',name:'NetShield Africa',kind:'Initiative',detail:'An emerging technology services initiative focused on IT support, cybersecurity, networking and business IT infrastructure.',tags:['IT support','Networking','Security'],visual:'shield',repo:'',demo:'',notes:'Early-stage initiative. Service scope and customer outcomes are not represented as verified achievements.'},
 {id:'shadowsentinel',name:'ShadowSentinel AI',kind:'Concept',detail:'A cybersecurity project concept designed to analyze network scan results and identify potential security risks.',tags:['AI concept','Risk analysis','Network data'],visual:'radar',repo:'',demo:'',notes:'Concept only. The visual is an illustrative interface, not a working scanner.'},
 {id:'securewatch',name:'SecureWatch',kind:'Concept',detail:'A cybersecurity monitoring and security management project concept.',tags:['Monitoring','Security','Dashboard'],visual:'pulse',repo:'',demo:'',notes:'Concept only. No real-time monitoring, incident counts or product performance are claimed.'},
 {id:'network-lab',name:'Network Engineering Laboratory',kind:'Practical lab',detail:'Cisco Packet Tracer exercises involving VLANs, routing, switching, IPv4, IPv6 and network security.',tags:['Cisco','VLANs','IPv6'],visual:'network',repo:'',demo:'',notes:'Practice-focused network topologies. Screenshots and configuration documentation can be added after verification.'},
 {id:'cyber-lab',name:'Cybersecurity Home Lab',kind:'Practical lab',detail:'A virtualized laboratory for exploring Linux, network analysis, cybersecurity tools and system administration.',tags:['VirtualBox','Linux','Wireshark'],visual:'terminal',repo:'',demo:'',notes:'A controlled learning environment, not a production SOC.'},
 {id:'netshield-pos',name:'NetShield POS',kind:'Concept',detail:'A point-of-sale system project designed around operations, inventory management, offline functionality and secure transactions.',tags:['POS','Inventory','Offline-first'],visual:'pos',repo:'',demo:'',notes:'Project concept. Live demo and source repository are not available yet.'},
];
export const learning = ['Cisco Networking Academy','Cisco Introduction to Networks','Cisco Ethical Hacker','Microsoft Learn','Google Cloud Cybersecurity'];
export const services = [
 ['IT Support & Technical Consulting','Practical support for everyday technical issues and business technology.'],
 ['Computer Maintenance & Troubleshooting','Identify issues, maintain systems and restore reliable performance.'],
 ['Network Installation & Configuration','Support for Wi-Fi, network devices, connectivity and basic setup.'],
 ['Cybersecurity Fundamentals & Security Assessments','Foundational security reviews and practical risk-reduction recommendations, with authorized scope.'],
 ['Software Installation & Support','Software installation, configuration, updates and user support.'],
 ['Small Business IT Infrastructure','Practical planning and support for reliable, maintainable business IT.'],
];
