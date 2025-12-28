
import React, { useState, useEffect, useCallback } from 'react';
import { Employee, Message, UserRole, AuthState, Consumer, AppNotification, AdminAccount, SystemLog, PasswordResetRequest } from './types';
import Layout from './components/Layout';
import ListingPage from './components/ListingPage';
import RegistrationForm from './components/RegistrationForm';
import ConsumerRegistrationForm from './components/ConsumerRegistrationForm';
import AdminRegistrationForm from './components/AdminRegistrationForm';
import LoginForm from './components/LoginForm';
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import ConsumerDashboard from './components/ConsumerDashboard';
import DashboardSelection from './components/DashboardSelection';
import ExplorePage from './components/ExplorePage';
import RegistrationSuccessModal from './components/RegistrationSuccessModal';
import InfoPage from './components/InfoPage';

// --- DEMO DATA GENERATORS ---
const DEMO_EMPLOYEES: Employee[] = [
  {
    id: 'emp_1',
    name: 'गजेन्द्र सिंह',
    mobile: '9694843264',
    whatsappNumber: '9694843264',
    password: 'ADMIN',
    category: 'सरकारी कर्मचारी',
    designation: 'सहायक अभियंता (AEN)',
    experience: '12 वर्ष',
    city: 'बसवा',
    workArea: 'बसवा सब-डिवीजन',
    workplace: 'AEN (O&M) OFFICE BASWA',
    residence: 'वार्ड नंबर 5, बसवा, दौसा, राजस्थान - 303327',
    description: '1. सब-डिवीजन तकनीकी प्रबंधन\n2. फील्ड कार्यों की निगरानी\n3. लाइन लॉस नियंत्रण\n4. स्टाफ सुपरविजन',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop',
    status: 'Approved',
    feeder: 'बसवा सिटी फीडर',
    isVerified: true,
    createdAt: Date.now()
  },
  {
    id: 'emp_2',
    name: 'राजेश कुमार',
    mobile: '9694843264',
    whatsappNumber: '9694843264',
    password: 'ADMIN',
    category: 'सरकारी कर्मचारी',
    designation: 'कनिष्ठ अभियंता (JEN)',
    experience: '5 वर्ष',
    city: 'बसवा',
    workArea: 'ग्रामीण क्षेत्र',
    workplace: 'JEN (O&M) OFFICE BASWA',
    residence: 'रेलवे कॉलोनी, बांदीकुई, दौसा, राजस्थान - 303313',
    description: '1. तकनीकी कार्य निष्पादन\n2. फॉल्ट ढूंढना व समाधान\n3. लाइन व ट्रांसफार्मर देखरेख\n4. मीटर टेस्टिंग कार्य',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
    status: 'Approved',
    feeder: 'बसवा ग्रामीण फीडर',
    isVerified: true,
    createdAt: Date.now()
  }
];

const DEMO_CONSUMERS: Consumer[] = [
  {
    id: 'cons_1',
    name: 'सुरेश मीणा',
    mobile: '9694843264',
    whatsappNumber: '9694843264',
    password: 'ADMIN',
    kNumber: '210123456781',
    accountNumber: 'ACC78901',
    meterNumber: 'MET9901',
    connectionType: 'घरेलू (Domestic)',
    feeder: 'बसवा सिटी फीडर',
    address: 'मकान नंबर 12, बसवा, दौसा - 303327',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop',
    isVerified: true,
    status: 'Approved',
    createdAt: Date.now()
  }
];

const DEMO_ADMINS: AdminAccount[] = [
  {
    id: 'admin_1',
    name: 'अमित कुमार',
    mobile: '9694843264',
    email: 'admin@mail.com',
    password: 'ADMIN',
    designation: 'अधिशासी अभियंता (XEN)',
    adminRole: 'मुख्य एडमिन (Super Admin)',
    address: 'सर्किल ऑफिस, दौसा, राजस्थान',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop',
    status: 'Approved',
    createdAt: Date.now()
  }
];

const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('bb_employees');
    return saved ? JSON.parse(saved) : DEMO_EMPLOYEES;
  });

  const [consumers, setConsumers] = useState<Consumer[]>(() => {
    const saved = localStorage.getItem('bb_consumers');
    return saved ? JSON.parse(saved) : DEMO_CONSUMERS;
  });

  const [admins, setAdmins] = useState<AdminAccount[]>(() => {
    const saved = localStorage.getItem('bb_admins');
    return saved ? JSON.parse(saved) : DEMO_ADMINS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('bb_messages');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('bb_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState<SystemLog[]>(() => {
    const saved = localStorage.getItem('bb_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [passwordRequests, setPasswordRequests] = useState<PasswordResetRequest[]>(() => {
    const saved = localStorage.getItem('bb_password_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [auth, setAuth] = useState<AuthState>({
    user: null,
    role: 'GUEST'
  });

  const [view, setView] = useState<'HOME' | 'EXPLORE' | 'REGISTER_EMP' | 'REGISTER_CONS' | 'LOGIN' | 'DASHBOARD' | 'INFO'>('HOME');
  const [exploreCategory, setExploreCategory] = useState('');
  const [loginMode, setLoginMode] = useState<'EMPLOYEE' | 'ADMIN' | 'CONSUMER'>('EMPLOYEE');
  const [authType, setAuthType] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  // Success Modal State
  const [successData, setSuccessData] = useState<{
    show: boolean;
    name: string;
    mobile: string;
    password?: string;
    role: string;
    user: any;
    userRole: UserRole;
  }>({ show: false, name: '', mobile: '', role: '', user: null, userRole: 'GUEST' });

  useEffect(() => {
    localStorage.setItem('bb_employees', JSON.stringify(employees));
    localStorage.setItem('bb_consumers', JSON.stringify(consumers));
    localStorage.setItem('bb_admins', JSON.stringify(admins));
    localStorage.setItem('bb_messages', JSON.stringify(messages));
    localStorage.setItem('bb_notifications', JSON.stringify(notifications));
    localStorage.setItem('bb_logs', JSON.stringify(logs));
    localStorage.setItem('bb_password_requests', JSON.stringify(passwordRequests));
  }, [employees, consumers, admins, messages, notifications, logs, passwordRequests]);

  const addLog = useCallback((action: string, details: string, targetId: string) => {
    const newLog: SystemLog = {
      id: Math.random().toString(36).substr(2, 9),
      action,
      performedBy: auth.user?.name || 'SYSTEM',
      targetId,
      details,
      timestamp: Date.now()
    };
    setLogs(prev => [newLog, ...prev].slice(0, 100));
  }, [auth.user]);

  const handleSendMessage = (message: Message) => {
    setMessages(prev => [message, ...prev]);
    triggerNotification(
      message.recipientId, 
      'नया इनबॉक्स मैसेज', 
      `${message.senderName} ने आपको एक पूछताछ भेजी है: ${message.subject}`,
      'MESSAGE_RECEIVED'
    );
    addLog('NEW_MESSAGE', `Message from ${message.senderName} to ${message.recipientName}`, message.id);
    alert('आपका मैसेज सफलतापूर्वक भेज दिया गया है!');
  };

  const deleteMessage = (id: string) => {
    if(window.confirm('क्या आप इस मैसेज को हटाना चाहते हैं?')) {
      setMessages(prev => prev.filter(m => m.id !== id));
      addLog('DELETE_MESSAGE', `Message deleted`, id);
    }
  };

  const triggerNotification = useCallback((recipientId: string, title: string, body: string, type: any) => {
    const newNotif: AppNotification = {
      id: Math.random().toString(36).substr(2, 9),
      userId: recipientId,
      title,
      message: body,
      type,
      isRead: false,
      createdAt: Date.now()
    };
    setNotifications(prev => [newNotif, ...prev]);
  }, []);

  const handleLogin = (mobileOrEmail: string, pass: string) => {
    if (loginMode === 'ADMIN') {
      const found = admins.find(a => a.mobile === mobileOrEmail && a.password === pass);
      if (found) {
        if (found.status !== 'Approved') {
          alert('आपका अकाउंट अभी अप्रूव नहीं हुआ है।');
          return;
        }
        setAuth({ user: found, role: 'ADMIN' });
        setView('DASHBOARD');
      } else alert('गलत मोबाइल नंबर या पासवर्ड');
      return;
    }

    if (loginMode === 'EMPLOYEE') {
      const found = employees.find(e => e.mobile === mobileOrEmail && e.password === pass);
      if (found) { setAuth({ user: found, role: 'EMPLOYEE' }); setView('DASHBOARD'); }
      else alert('गलत मोबाइल नंबर या पासवर्ड');
    } else if (loginMode === 'CONSUMER') {
      const found = consumers.find(c => c.mobile === mobileOrEmail && c.password === pass);
      if (found) { setAuth({ user: found, role: 'CONSUMER' }); setView('DASHBOARD'); }
      else alert('गलत मोबाइल नंबर या पासवर्ड');
    }
  };

  const handleLogout = () => {
    setAuth({ user: null, role: 'GUEST' });
    setView('HOME');
  };

  const updateProfile = (updated: any) => {
    if (auth.role === 'EMPLOYEE') setEmployees(prev => prev.map(e => e.id === updated.id ? updated : e));
    else if (auth.role === 'CONSUMER') setConsumers(prev => prev.map(c => c.id === updated.id ? updated : c));
    setAuth(prev => ({ ...prev, user: updated }));
    alert('प्रोफ़ाइल अपडेट हो गई है!');
  };

  return (
    <Layout 
      currentView={view} 
      setView={setView} 
      auth={auth} 
      onLogout={handleLogout}
      notifications={notifications.filter(n => n.userId === auth.user?.id)}
      onMarkRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))}
    >
      <main className="pb-24 pt-4 px-4 max-w-lg mx-auto min-h-[70vh]">
        {view === 'HOME' && (
          <ListingPage 
            employees={employees.filter(e => e.status === 'Approved')} 
            onSendMessage={handleSendMessage}
            onRegisterClick={() => setView('LOGIN')}
            onCategoryClick={(cat) => { setExploreCategory(cat); setView('EXPLORE'); }}
            onAuthFlow={(mode, type) => { setLoginMode(mode); setAuthType(type); setView('LOGIN'); }}
            onInfoClick={() => setView('INFO')}
            auth={auth}
            setView={setView}
          />
        )}

        {view === 'INFO' && <InfoPage onBack={() => setView('HOME')} />}

        {view === 'EXPLORE' && (
          <ExplorePage 
            employees={employees.filter(e => e.status === 'Approved')} 
            consumers={consumers.filter(c => c.status === 'Approved')}
            initialCategory={exploreCategory}
            onSendMessage={handleSendMessage}
            onAuthFlow={(mode, type) => { setLoginMode(mode); setAuthType(type); setView('LOGIN'); }}
            auth={auth}
            setView={setView}
          />
        )}
        
        {view === 'LOGIN' && (
          <div className="space-y-6">
            <DashboardSelection onSelectLogin={(mode) => { setLoginMode(mode); setAuthType('LOGIN'); }} />
            <LoginForm 
              onLogin={handleLogin} 
              onPasswordResetRequest={(name, mobile) => setPasswordRequests(prev => [...prev, { id: Math.random().toString(36).substr(2, 9), name, mobile, status: 'Pending', timestamp: Date.now() }])}
              isAdminMode={loginMode === 'ADMIN'} 
              isConsumerMode={loginMode === 'CONSUMER'} 
              onBack={() => setView('HOME')} 
            />
          </div>
        )}

        {view === 'DASHBOARD' && auth.user && (
          <>
            {auth.role === 'ADMIN' && (
              <AdminDashboard 
                employees={employees} consumers={consumers} admins={admins} messages={messages} logs={logs} passwordRequests={passwordRequests}
                onUpdateStatus={(id, status) => setEmployees(prev => prev.map(e => e.id === id ? { ...e, status } : e))}
                onUpdateConsumerStatus={(id, status) => setConsumers(prev => prev.map(c => c.id === id ? { ...c, status } : c))}
                onUpdateAdminStatus={(id, status) => setAdmins(prev => prev.map(a => a.id === id ? { ...a, status } : a))}
                onUpdatePasswordRequest={(id, status) => setPasswordRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Resolved' } : r))}
                onEditEntity={(type, data) => {}}
                onDeleteMessage={deleteMessage}
              />
            )}
            {auth.role === 'EMPLOYEE' && (
              <EmployeeDashboard 
                employee={auth.user as Employee} 
                messages={messages.filter(m => m.recipientId === auth.user?.id)} 
                onUpdateProfile={updateProfile} 
                onDeleteMessage={deleteMessage}
              />
            )}
            {auth.role === 'CONSUMER' && (
              <ConsumerDashboard 
                consumer={auth.user as Consumer} 
                messages={messages.filter(m => m.recipientId === auth.user?.id)} 
                onUpdateProfile={updateProfile} 
                onDeleteMessage={deleteMessage}
              />
            )}
          </>
        )}

        {successData.show && (
          <RegistrationSuccessModal 
            name={successData.name} mobile={successData.mobile} password={successData.password} role={successData.role}
            onConfirm={() => { setAuth({ user: successData.user, role: successData.userRole }); setView('DASHBOARD'); setSuccessData({ ...successData, show: false }); }}
          />
        )}
      </main>
    </Layout>
  );
};

export default App;
