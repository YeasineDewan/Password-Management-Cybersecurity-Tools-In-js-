import React from "react";
import { Navbar } from "./components/navbar.tsx";
import { Sidebar } from "./components/sidebar.tsx";
import { DashboardOverview } from "./components/dashboard-overview.tsx";
import { motion } from "framer-motion";
import { Tabs, Tab, Card, CardBody } from "@heroui/react";
import { Icon } from "@iconify/react";
import { PasswordGenerator } from "./components/password-generator.tsx";
import { EncryptionTool } from "./components/encryption-tool.tsx";
import { HashingTool } from "./components/hashing-tool.tsx";
import { HashCracker } from "./components/hash-cracker.tsx";
import { SmartNotepad } from "./components/smart-notepad.tsx";
import { SecurityAssessment } from "./components/security-assessment.tsx";
import { PasswordAnalyzer } from "./components/password-analyzer.tsx";
import { NetworkScanner } from "./components/network-scanner.tsx";
import { EncryptionLearning } from "./components/encryption-learning.tsx";
import { SecurityTraining } from "./components/security-training.tsx";
import { CertificateManager } from "./components/certificate-manager.tsx";
import { SecurityNews } from "./components/security-news.tsx";
import { AdvancedSettings } from "./components/advanced-settings.tsx";

export default function App() {
  const [activeTab, setActiveTab] = React.useState<string>("dashboard");
  
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
      case "password-generator":
        return <PasswordGenerator />;
      case "encryption":
        return <EncryptionTool />;
      case "hashing":
        return <HashingTool />;
      case "hash-cracker":
        return <HashCracker />;
      case "notepad":
        return <SmartNotepad />;
      case "security-assessment":
        return <SecurityAssessment />;
      case "password-analyzer":
        return <PasswordAnalyzer />;
      case "network-scanner":
        return <NetworkScanner />;
      case "encryption-learning":
        return <EncryptionLearning />;
      case "security-training":
        return <SecurityTraining />;
      case "certificate-manager":
        return <CertificateManager />;
      case "security-news":
        return <SecurityNews />;
      case "advanced-settings":
        return <AdvancedSettings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-7xl mx-auto"
          >
            {renderContent()}
          </motion.div>
          
          <footer className="mt-8 text-center text-foreground-400 text-sm">
            <p>
              This toolkit is for educational purposes only. Always use encryption and security tools responsibly.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}