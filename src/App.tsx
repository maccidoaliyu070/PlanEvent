import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { cn } from './lib/utils';
import {
  LayoutDashboard,
  Calendar,
  BarChart3,
  Search,
  Plus,
  Bell,
  User,
  Settings,
  Sparkles,
  TrendingUp,
  Briefcase,
  FileText
} from 'lucide-react';
import { StatCard } from './components/StatCard';
import { Projects } from './components/Projects';
import { Invoices } from './components/Invoices';
import { EventPlannerModal } from './components/EventPlannerModal';
import { Modal } from './components/Modal';
import { MOCK_PROJECTS, MOCK_INVOICES, CHART_DATA, EVENT_TYPES } from './constants';
import { Project, Invoice } from './types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'projects' | 'invoices' | 'analytics' | 'settings'>('dashboard');
  
  // Load initial data from localStorage or use defaults
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('planevent_projects');
    return saved ? JSON.parse(saved) : MOCK_PROJECTS;
  });
  
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('planevent_invoices');
    return saved ? JSON.parse(saved) : MOCK_INVOICES;
  });

  // Persist to localStorage whenever state changes
  React.useEffect(() => {
    localStorage.setItem('planevent_projects', JSON.stringify(projects));
  }, [projects]);

  React.useEffect(() => {
    localStorage.setItem('planevent_invoices', JSON.stringify(invoices));
  }, [invoices]);

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isPlanEventModalOpen, setIsPlanEventModalOpen] = useState(false);

  // Quick Add Project State
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDate, setNewProjectDate] = useState('');

  const stats = useMemo(() => [
    { label: 'Total Projects', value: projects.length, change: '+12%', icon: 'Briefcase' as const },
    { label: 'Revenue', value: `$${invoices.reduce((acc, inv) => acc + (inv.status === 'Paid' ? inv.amount : 0), 0).toLocaleString()}`, change: '+24%', icon: 'TrendingUp' as const },
    { label: 'Invoices', value: invoices.length, change: '-3%', icon: 'FileText' as const },
    { label: 'Completed', value: projects.filter(p => p.status === 'Completed').length, change: '+8%', icon: 'Sparkles' as const },
  ], [projects, invoices]);

  const handleQuickAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName || !newProjectDate) return;

    const project: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name: newProjectName,
      date: newProjectDate,
      type: 'General',
      status: 'Upcoming',
      budget: 0
    };

    setProjects([project, ...projects]);
    setNewProjectName('');
    setNewProjectDate('');
    setIsProjectModalOpen(false);
  };

  const handlePlanEvent = (data: { name: string; date: string; type: string; setup: string }) => {
    const selectedType = EVENT_TYPES.find(t => t.name === data.type);
    const amount = (selectedType?.basePrice || 1000) + 250;

    const project: Project = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      status: 'Upcoming',
      budget: amount
    };
    
    // Create matching unpaid invoice
    const invoice: Invoice = {
      id: `INV-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      title: `Plan Deposit - ${data.name}`,
      amount: amount,
      status: 'Unpaid',
      date: new Date().toISOString().split('T')[0]
    };

    setProjects([project, ...projects]);
    setInvoices([invoice, ...invoices]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <StatCard key={i} {...stat} />
              ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Chart Section */}
              <section className="xl:col-span-2 glass-card p-6">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold">Revenue Pulse</h2>
                  <select className="bg-slate-900 text-xs font-medium border border-border rounded-lg px-2 py-1 focus:outline-none">
                    <option>Last 6 Months</option>
                    <option>Yearly</option>
                  </select>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CHART_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94A3B8', fontSize: 12 }}
                      />
                      <YAxis hide />
                      <Tooltip
                        cursor={{ fill: 'rgba(34, 211, 238, 0.05)' }}
                        contentStyle={{
                          backgroundColor: '#0F172A',
                          borderColor: '#1E293B',
                          borderRadius: '12px',
                          color: '#F8FAFC'
                        }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {CHART_DATA.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={index === CHART_DATA.length - 1 ? '#22D3EE' : '#1E293B'}
                            className="hover:fill-primary transition-all duration-300"
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              {/* Quick Actions Card */}
              <section className="glass-card p-6 flex flex-col gap-6">
                <h2 className="text-xl font-bold">Quick Actions</h2>
                <div className="grid grid-cols-1 gap-4">
                  <ActionCard
                    icon={<Plus className="text-slate-900" />}
                    title="Add New Project"
                    description="Easily track a custom event."
                    onClick={() => setIsProjectModalOpen(true)}
                    variant="primary"
                  />
                  <ActionCard
                    icon={<Sparkles className="text-primary" />}
                    title="Plan Experience"
                    description="Use our pre-built event templates."
                    onClick={() => setIsPlanEventModalOpen(true)}
                    variant="secondary"
                  />
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <Projects projects={projects.slice(0, 3)} />
              <Invoices invoices={invoices.slice(0, 3)} />
            </div>
          </motion.div>
        );
      case 'projects':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-primary/5 p-6 rounded-2xl border border-primary/20">
              <div>
                <h2 className="text-2xl font-bold text-primary">Master Planning</h2>
                <p className="text-secondary mt-1">Design and manage your upcoming event experiences.</p>
              </div>
              <button onClick={() => setIsPlanEventModalOpen(true)} className="btn-primary flex items-center gap-2 px-6 py-3">
                <Sparkles size={18} />
                Plan New Event
              </button>
            </div>
            <Projects projects={projects} />
          </motion.div>
        );
      case 'invoices':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Invoices invoices={invoices} />
          </motion.div>
        );
      case 'analytics':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center"
          >
            <BarChart3 size={48} className="mx-auto text-primary mb-4 opacity-50" />
            <h2 className="text-2xl font-bold">Analytics Engine</h2>
            <p className="text-secondary mt-2">Deep insights into your event performance and trends.</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-900 rounded-xl border border-border">
                <p className="text-3xl font-bold text-primary">94%</p>
                <p className="text-xs text-secondary mt-1">Client Satisfaction</p>
              </div>
              <div className="p-6 bg-slate-900 rounded-xl border border-border">
                <p className="text-3xl font-bold text-emerald-400">+$12k</p>
                <p className="text-xs text-secondary mt-1">Avg. Project Value</p>
              </div>
              <div className="p-6 bg-slate-900 rounded-xl border border-border">
                <p className="text-3xl font-bold text-cyan-400">22</p>
                <p className="text-xs text-secondary mt-1">Monthly Leads</p>
              </div>
            </div>
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl bg-card border border-border rounded-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-border bg-slate-900/50">
              <h2 className="text-xl font-bold">System Configuration</h2>
              <p className="text-sm text-secondary">Manage your dashboard preferences and account.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notification Alerts</p>
                  <p className="text-xs text-secondary">Receive real-time updates for new invoices.</p>
                </div>
                <div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-slate-900 rounded-full translate-x-6"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto-Archive Projects</p>
                  <p className="text-xs text-secondary">Archive projects 30 days after completion.</p>
                </div>
                <div className="w-12 h-6 bg-slate-800 rounded-full relative p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-slate-600 rounded-full"></div>
                </div>
              </div>
              <div className="pt-6 border-t border-border mt-6">
                <button className="btn-secondary w-full">Export Organization Data</button>
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Sidebar - Navigation */}
      <aside className="w-full lg:w-64 bg-card border-b lg:border-r border-border p-4 lg:p-6 flex flex-col shrink-0">
        <div className="flex items-center gap-2 lg:gap-3 mb-6 lg:mb-10 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded-lg lg:rounded-xl flex items-center justify-center">
            <Calendar className="text-slate-900 w-5 h-5 lg:w-6 lg:h-6" />
          </div>
          <h1 className="text-xl lg:text-2xl font-black gradient-text tracking-tighter italic">PlanEvent</h1>
        </div>

        <nav className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 gap-1 lg:space-y-1 flex-1 custom-scrollbar scrollbar-hide">
          <NavItem 
            icon={<LayoutDashboard size={18} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<Briefcase size={18} />} 
            label="Projects" 
            active={activeTab === 'projects'} 
            onClick={() => setActiveTab('projects')} 
          />
          <NavItem 
            icon={<FileText size={18} />} 
            label="Invoices" 
            active={activeTab === 'invoices'} 
            onClick={() => setActiveTab('invoices')} 
          />
          <NavItem 
            icon={<BarChart3 size={18} />} 
            label="Analytics" 
            active={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')} 
          />
          <NavItem 
            icon={<Settings size={18} />} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
        </nav>

        <div className="hidden lg:block mt-auto pt-6 border-t border-border">
          <div className="flex items-center gap-3 p-2 group cursor-pointer hover:bg-slate-800 rounded-lg transition-colors">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center border border-primary/20">
              <User size={16} className="text-primary" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">Aliyu Maccido</p>
              <p className="text-xs text-secondary truncate">Lead Coordinator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight capitalize">{activeTab}</h1>
            <p className="text-secondary mt-1">
              {activeTab === 'dashboard' && "Check your current event status and latest updates."}
              {activeTab === 'projects' && "Manage and coordinate all active and upcoming event projects."}
              {activeTab === 'invoices' && "Track your financial records and billing status."}
              {activeTab === 'analytics' && "Detailed insights into your planning efficiency."}
              {activeTab === 'settings' && "Configure your dashboard and account preferences."}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search anything..."
                className="bg-slate-900/50 border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-full md:w-64"
              />
            </div>
            <button className="p-2 glass-card hover:bg-slate-800 relative">
              <Bell className="w-5 h-5 text-secondary" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-card"></span>
            </button>
          </div>
        </header>

        {renderContent()}
      </main>

      {/* Modals */}
      <Modal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        title="Quick Add Project"
      >
        <form onSubmit={handleQuickAddProject} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Project Name</label>
            <input
              type="text"
              required
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              className="w-full bg-slate-900 border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary"
              placeholder="e.g. Annual Gala 2024"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Deadline Date</label>
            <input
              type="date"
              required
              value={newProjectDate}
              onChange={(e) => setNewProjectDate(e.target.value)}
              className="w-full bg-slate-900 border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary"
            />
          </div>
          <button type="submit" className="btn-primary w-full mt-4">
            Create Project
          </button>
        </form>
      </Modal>

      <EventPlannerModal
        isOpen={isPlanEventModalOpen}
        onClose={() => setIsPlanEventModalOpen(false)}
        onAdd={handlePlanEvent}
      />
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 md:gap-3 px-3 py-2 rounded-xl text-xs md:text-sm font-medium transition-all group whitespace-nowrap",
        active
          ? "bg-primary/10 text-primary border border-primary/20"
          : "text-secondary hover:text-text-primary hover:bg-slate-800"
      )}
    >
      <span className={cn("transition-colors", active ? "text-primary" : "group-hover:text-primary")}>
        {icon}
      </span>
      {label}
    </button>
  );
}

function ActionCard({
  icon,
  title,
  description,
  onClick,
  variant
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  variant: 'primary' | 'secondary';
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-start gap-4 p-4 rounded-xl border transition-all text-left w-full group",
        variant === 'primary'
          ? "bg-slate-900 hover:bg-slate-800 border-border"
          : "bg-primary/5 hover:bg-primary/10 border-primary/20"
      )}
    >
      <div className={cn(
        "p-2 rounded-lg",
        variant === 'primary' ? "bg-primary" : "bg-primary/10"
      )}>
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-sm group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-secondary text-xs mt-1">{description}</p>
      </div>
    </button>
  );
}

function InsightItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-border/50">
      <span className="text-xs text-secondary">{label}</span>
      <span className="text-sm font-bold text-primary">{value}</span>
    </div>
  );
}

