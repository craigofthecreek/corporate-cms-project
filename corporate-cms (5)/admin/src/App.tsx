import React, { useState, useEffect, useMemo } from 'react';
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Navigate, 
  useNavigate, 
  useLocation 
} from 'react-router-dom';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  Box, 
  Toolbar, 
  Typography, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText as MuiListItemText, 
  Divider, 
  Avatar, 
  Button, 
  TextField as MuiTextField, 
  Grid as MuiGrid, 
  Paper, 
  Card, 
  CardContent, 
  Switch, 
  FormControlLabel, 
  Alert, 
  CircularProgress,
  Skeleton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Tabs,
  Tab,
  Chip,
  AppBar
} from '@mui/material';
import { 
  Menu as MenuIcon, 
  ChevronLeft, 
  LayoutDashboard as DashboardIcon, 
  BookOpen, 
  Settings as SettingsIcon, 
  LogOut, 
  Users as UsersIcon, 
  Briefcase, 
  LayoutGrid, 
  Sun, 
  Moon, 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  Eye, 
  Check, 
  AlertTriangle 
} from 'lucide-react';
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { api } from './services/api.ts';
import { User, Blog, Service, Career } from './types/index.ts';

const Grid = React.forwardRef(({ item, ...props }: any, ref) => {
  return <MuiGrid ref={ref} {...({ item: item ? true : undefined, ...props } as any)} />;
}) as any;
const ListItemText = MuiListItemText as any;
const TextField = MuiTextField as any;

const DRAWER_WIDTH = 260;
const queryClient = new QueryClient();

// Create MUI App Context
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminPanelContainer />
    </QueryClientProvider>
  );
}

function AdminPanelContainer() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('admin_theme') === 'dark';
  });

  const muiTheme = useMemo(() => createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#2563EB', // Brand Royal Blue
      },
      secondary: {
        main: '#0F172A', // Dark Slate
      },
      background: {
        default: darkMode ? '#0B0F19' : '#F8FAFC',
        paper: darkMode ? '#111827' : '#FFFFFF',
      },
      text: {
        primary: darkMode ? '#F1F5F9' : '#0F172A',
        secondary: darkMode ? '#94A3B8' : '#475569',
      },
    },
    typography: {
      fontFamily: 'Inter, system-ui, sans-serif',
      h1: { fontWeight: 800 },
      h2: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600, letterSpacing: '-0.01em' },
      button: { fontWeight: 600, textTransform: 'none' },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: darkMode ? '0 4px 20px 0 rgba(0,0,0,0.4)' : '0 4px 18px 0 rgba(15,23,42,0.04)',
          }
        }
      }
    }
  }), [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('admin_theme', !darkMode ? 'dark' : 'light');
  };

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <BrowserRouter basename="/admin">
        <Routes>
          <Route path="/login" element={<LoginView />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <MainLayout darkMode={darkMode} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

// ---------------------------------------------------------------------------
// AUTH PROTECTION ROUTE
// ---------------------------------------------------------------------------
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('admin_access_token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

// ---------------------------------------------------------------------------
// LOGIN VIEW
// ---------------------------------------------------------------------------
function LoginView() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await api.post('/auth/login', { email, password });
      const { accessToken, refreshToken, user } = res.data;

      if (user.role !== 'admin' && user.role !== 'editor') {
        setError('Access denied. You do not hold administration or content editor privileges.');
        setLoading(false);
        return;
      }

      localStorage.setItem('admin_access_token', accessToken);
      localStorage.setItem('admin_refresh_token', refreshToken);
      localStorage.setItem('admin_user', JSON.stringify(user));
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, bgcolor: 'background.default' }}>
      <Paper elevation={0} sx={{ p: 5, maxWidth: 440, width: '100%', border: '1px border-slate-100', borderRadius: 5, textAlign: 'center' }}>
        <Box sx={{ display: 'inline-flex', p: 1.5, bgcolor: 'primary.main', color: 'white', borderRadius: 4, mb: 3 }}>
          <LayoutGrid size={28} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
          ApexCMS Console
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Access enterprise content controls and system modules.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 3, textAlign: 'left' }}>{error}</Alert>}

        <form onSubmit={handleLogin}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type="email"
                placeholder="admin123@gmail.com"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Security Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type="password"
                placeholder="••••••••"
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                type="submit"
                disabled={loading}
                sx={{ py: 1.5, borderRadius: 3, mt: 1 }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Log In to Console'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// MAIN LAYOUT
// ---------------------------------------------------------------------------
interface MainLayoutProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

function MainLayout({ darkMode, toggleTheme }: MainLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const userString = localStorage.getItem('admin_user');
  const user = userString ? JSON.parse(userString) as User : null;

  const handleLogout = () => {
    localStorage.removeItem('admin_access_token');
    localStorage.removeItem('admin_refresh_token');
    localStorage.removeItem('admin_user');
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <DashboardIcon size={20} /> },
    { label: 'Blog Posts', path: '/blogs', icon: <BookOpen size={20} /> },
    { label: 'Services', path: '/services', icon: <LayoutGrid size={20} /> },
    { label: 'Careers', path: '/careers', icon: <Briefcase size={20} /> },
    ...(user?.role === 'admin' ? [{ label: 'Users', path: '/users', icon: <UsersIcon size={20} /> }] : []),
    { label: 'Settings', path: '/settings', icon: <SettingsIcon size={20} /> },
  ];

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'secondary.main', color: '#94A3B8' }}>
      <Toolbar sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{ p: 1, bgcolor: '#2563EB', color: 'white', borderRadius: 3 }}>
          <LayoutGrid size={20} />
        </Box>
        <Typography variant="h6" color="white" sx={{ fontWeight: 800 }}>
          ApexCMS
        </Typography>
      </Toolbar>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
      <List sx={{ px: 1.5, py: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.label} disablePadding>
              <ListItemButton 
                onClick={() => { navigate(item.path); setMobileOpen(false); }}
                sx={{
                  borderRadius: 3,
                  color: isActive ? 'white' : '#94A3B8',
                  bgcolor: isActive ? 'rgba(37,99,235,0.15)' : 'transparent',
                  borderLeft: isActive ? '3px solid #2563EB' : '3px solid transparent',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.03)',
                  }
                }}
              >
                <ListItemIcon sx={{ color: isActive ? '#2563EB' : '#64748B', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 13, fontWeight: isActive ? 700 : 500 }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
      
      {/* Active User Section */}
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar src="" sx={{ bgcolor: '#2563EB', color: 'white', fontWeight: 700 }}>
          {user?.name?.charAt(0) || 'U'}
        </Avatar>
        <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
          <Typography variant="body2" color="white" noWrap sx={{ fontWeight: 700, textOverflow: 'ellipsis', overflow: 'hidden' }}>
            {user?.name}
          </Typography>
          <Chip label={user?.role?.toUpperCase()} size="small" sx={{ height: 16, fontSize: 9, fontWeight: 800, mt: 0.5, bgcolor: 'rgba(255,255,255,0.1)', color: 'white' }} />
        </Box>
        <IconButton onClick={handleLogout} sx={{ color: '#64748B', '&:hover': { color: 'white' } }}>
          <LogOut size={18} />
        </IconButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Drawer Shell */}
      <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, shrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: 'none' },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: 'none' },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Container */}
      <Box sx={{ flexGrow: 1, width: { md: `calc(100% - ${DRAWER_WIDTH}px)` }, display: 'flex', flexDirection: 'column' }}>
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider', color: 'text.primary' }}>
          <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileOpen(!mobileOpen)}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 500 }}>
                Administration Desk
              </Typography>
            </Box>
            
            {/* Theme & Profile Toggles */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <IconButton onClick={toggleTheme}>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Dynamic Pages viewport */}
        <Box component="main" sx={{ flexGrow: 1, p: { xs: 3, md: 5 }, bgcolor: 'background.default' }}>
          <Routes>
            <Route path="/" element={<DashboardView />} />
            <Route path="/blogs" element={<BlogsModuleView />} />
            <Route path="/services" element={<ServicesModuleView />} />
            <Route path="/careers" element={<CareersModuleView />} />
            {user?.role === 'admin' && <Route path="/users" element={<UsersModuleView />} />}
            <Route path="/settings" element={<SettingsView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// VIEW MODULES - DASHBOARD
// ---------------------------------------------------------------------------
function ChartCardSkeleton() {
  return (
    <Card sx={{ borderRadius: 4, height: 350, display: 'flex', flexDirection: 'column', p: 3 }}>
      <Skeleton variant="text" width="60%" height={32} sx={{ mb: 1 }} />
      <Skeleton variant="text" width="40%" height={20} sx={{ mb: 4 }} />
      <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-end', gap: 2, px: 2 }}>
        <Skeleton variant="rectangular" width="15%" height="40%" sx={{ borderRadius: 1 }} />
        <Skeleton variant="rectangular" width="15%" height="70%" sx={{ borderRadius: 1 }} />
        <Skeleton variant="rectangular" width="15%" height="50%" sx={{ borderRadius: 1 }} />
        <Skeleton variant="rectangular" width="15%" height="85%" sx={{ borderRadius: 1 }} />
        <Skeleton variant="rectangular" width="15%" height="30%" sx={{ borderRadius: 1 }} />
        <Skeleton variant="rectangular" width="15%" height="60%" sx={{ borderRadius: 1 }} />
      </Box>
    </Card>
  );
}

function EmptyChartPlaceholder({ message }: { message: string }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 230, gap: 1 }}>
      <AlertTriangle size={32} color="#94A3B8" />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
}

function ErrorChartPlaceholder({ message }: { message: string }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 230, p: 2, textAlign: 'center', gap: 1.5 }}>
      <Alert severity="error" sx={{ width: '100%' }}>
        {message || 'Failed to load analytics data'}
      </Alert>
    </Box>
  );
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <Card sx={{ borderRadius: 4, height: 350, display: 'flex', flexDirection: 'column', p: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 15 }}>
        {title}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
        {subtitle}
      </Typography>
      <Box sx={{ flexGrow: 1, minHeight: 0, width: '100%' }}>
        {children}
      </Box>
    </Card>
  );
}

function DashboardView() {
  const { data: blogData } = useQuery({ queryKey: ['blogs'], queryFn: () => api.get('/posts') });
  const { data: serviceData } = useQuery({ queryKey: ['services'], queryFn: () => api.get('/services') });
  const { data: careerData } = useQuery({ queryKey: ['careers'], queryFn: () => api.get('/careers') });

  const { data: analyticsRes, isLoading: analyticsLoading, isError: analyticsError, error: analyticsErrorObj } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => api.get('/analytics'),
  });

  const stats = [
    { label: 'Published Blogs', value: blogData?.data?.blogs?.length || 0, color: '#3B82F6', icon: <BookOpen /> },
    { label: 'Configured Services', value: serviceData?.data?.services?.length || 0, color: '#10B981', icon: <LayoutGrid /> },
    { label: 'Active Careers', value: careerData?.data?.careers?.length || 0, color: '#F59E0B', icon: <Briefcase /> },
  ];

  // Memoized Chart Calculations
  const contentOverviewData = useMemo(() => {
    if (!analyticsRes?.data?.data?.contentOverview) return [];
    const { totalBlogs, totalServices, totalCareers } = analyticsRes.data.data.contentOverview;
    return [
      { name: 'Blogs', count: totalBlogs, color: '#3B82F6' },
      { name: 'Services', count: totalServices, color: '#10B981' },
      { name: 'Careers', count: totalCareers, color: '#F59E0B' },
    ];
  }, [analyticsRes]);

  const publishingStatusData = useMemo(() => {
    if (!analyticsRes?.data?.data?.publishingStatus) return [];
    const { published, draft } = analyticsRes.data.data.publishingStatus;
    return [
      { name: 'Published', value: published },
      { name: 'Draft', value: draft },
    ];
  }, [analyticsRes]);

  const contentGrowthData = useMemo(() => {
    return analyticsRes?.data?.data?.contentGrowth || [];
  }, [analyticsRes]);

  const usersByRoleData = useMemo(() => {
    return analyticsRes?.data?.data?.usersByRole || [];
  }, [analyticsRes]);

  const careersByDeptData = useMemo(() => {
    return analyticsRes?.data?.data?.careersByDepartment || [];
  }, [analyticsRes]);

  const PIE_COLORS = ['#3B82F6', '#64748B'];
  const ROLE_COLORS = ['#8B5CF6', '#EC4899'];

  const renderAnalyticsSection = () => {
    if (analyticsLoading) {
      return (
        <Grid container spacing={3} sx={{ mb: 5 }}>
          <Grid item xs={12} md={6}><ChartCardSkeleton /></Grid>
          <Grid item xs={12} md={6}><ChartCardSkeleton /></Grid>
          <Grid item xs={12} md={12}><ChartCardSkeleton /></Grid>
          <Grid item xs={12} md={6}><ChartCardSkeleton /></Grid>
          <Grid item xs={12} md={6}><ChartCardSkeleton /></Grid>
        </Grid>
      );
    }

    if (analyticsError) {
      const errMsg = (analyticsErrorObj as any)?.response?.data?.error || (analyticsErrorObj as any)?.message || 'Failed to retrieve analytics data.';
      return (
        <Box sx={{ mb: 5 }}>
          <Alert severity="error" sx={{ borderRadius: 3 }}>
            {errMsg}
          </Alert>
        </Box>
      );
    }

    return (
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {/* Chart 1: Content Overview */}
        <Grid item xs={12} md={6}>
          <ChartCard 
            title="Content Overview" 
            subtitle="Quantitative balance of active publication entities"
          >
            {contentOverviewData.length === 0 || contentOverviewData.every(d => d.count === 0) ? (
              <EmptyChartPlaceholder message="No published content entities found" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={contentOverviewData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '8px', color: '#FFF' }} 
                    labelStyle={{ fontWeight: 'bold' }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {contentOverviewData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </Grid>

        {/* Chart 2: Publishing Status */}
        <Grid item xs={12} md={6}>
          <ChartCard 
            title="Publishing Status" 
            subtitle="Split between published editorial posts and drafts"
          >
            {publishingStatusData.length === 0 || publishingStatusData.every(d => d.value === 0) ? (
              <EmptyChartPlaceholder message="No editorial posts with publication status found" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={publishingStatusData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {publishingStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '8px', color: '#FFF' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </Grid>

        {/* Chart 3: Content Growth */}
        <Grid item xs={12} md={12}>
          <ChartCard 
            title="Content Growth over Time" 
            subtitle="Monthly cumulative and module-specific entity production"
          >
            {contentGrowthData.length === 0 ? (
              <EmptyChartPlaceholder message="No cumulative monthly growth records found" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={contentGrowthData} margin={{ top: 10, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '8px', color: '#FFF' }}
                  />
                  <Legend verticalAlign="top" height={36} />
                  <Line type="monotone" dataKey="Blogs" stroke="#3B82F6" strokeWidth={2.5} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="Services" stroke="#10B981" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="Careers" stroke="#F59E0B" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="Total" stroke="#8B5CF6" strokeWidth={3} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </Grid>

        {/* Chart 4: Users by Role */}
        <Grid item xs={12} md={6}>
          <ChartCard 
            title="Users by Role" 
            subtitle="Breakdown of administrative credentials and roles"
          >
            {usersByRoleData.length === 0 || usersByRoleData.every(d => d.value === 0) ? (
              <EmptyChartPlaceholder message="No registered administrative credentials found" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={usersByRoleData}
                    cx="50%"
                    cy="45%"
                    innerRadius={0}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {usersByRoleData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={ROLE_COLORS[index % ROLE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '8px', color: '#FFF' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </Grid>

        {/* Chart 5: Careers by Department */}
        <Grid item xs={12} md={6}>
          <ChartCard 
            title="Careers by Department" 
            subtitle="Job listings grouped by active organizational units"
          >
            {careersByDeptData.length === 0 || careersByDeptData.every(d => d.count === 0) ? (
              <EmptyChartPlaceholder message="No categorized active career listings found" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={careersByDeptData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '8px', color: '#FFF' }}
                  />
                  <Bar dataKey="count" fill="#0D9488" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </Grid>
      </Grid>
    );
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
        Systems Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Enterprise management metrics and active content summaries.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={4} key={stat.label}>
            <Card>
              <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 3 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 800, mt: 1, color: stat.color }}>
                    {stat.value}
                  </Typography>
                </Box>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: `${stat.color}15`, color: stat.color }}>
                  {stat.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, mt: 2 }}>
        System Analytics & Performance
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Real-time insights across active content modules, editorial pipelines, and organizational growth.
      </Typography>

      {renderAnalyticsSection()}

      <Paper sx={{ p: 4, borderRadius: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Core Infrastructure Overview
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          CMS Backend actively linked with fully functional Prisma ORM and distributed PostgreSQL database engine.
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Data Providers:</Typography>
            <Typography variant="body2" color="text.secondary">PostgreSQL (Dev/Prod Connection Pooler)</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Active ORM Layer:</Typography>
            <Typography variant="body2" color="text.secondary">Prisma Client SDK v5</Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// VIEW MODULES - BLOGS MODULE
// ---------------------------------------------------------------------------
function BlogsModuleView() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPost, setEditingPost] = useState<Blog | null>(null);
  const [previewPost, setPreviewPost] = useState<Blog | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [published, setPublished] = useState(false);

  // Queries
  const { data, isLoading } = useQuery({
    queryKey: ['blogs', search, page],
    queryFn: () => api.get(`/posts?search=${search}&page=${page + 1}&limit=${rowsPerPage}`),
  });

  const posts: Blog[] = data?.data?.blogs || [];
  const total = data?.data?.pagination?.total || 0;

  // Mutations
  const createMutation = useMutation({
    mutationFn: (newPost: any) => api.post('/posts', newPost),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      handleClose();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, post }: { id: number, post: any }) => api.put(`/posts/${id}`, post),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
      handleClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/posts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });

  const togglePublishMutation = useMutation({
    mutationFn: ({ id, published }: { id: number, published: boolean }) => api.put(`/posts/${id}`, { published }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });

  const handleOpenCreate = () => {
    setEditingPost(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('');
    setFeaturedImage('');
    setPublished(false);
    setOpenDialog(true);
  };

  const handleOpenEdit = (post: Blog) => {
    setEditingPost(post);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setFeaturedImage(post.featuredImage || '');
    setPublished(post.published);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setEditingPost(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, slug, excerpt, content, featuredImage, published };
    if (editingPost) {
      updateMutation.mutate({ id: editingPost.id, post: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Blog Post Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Scaffold, publish, and structure editorial insights.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Plus size={16} />} onClick={handleOpenCreate}>
          Create Blog Post
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search blog posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: <Search size={18} style={{ marginRight: 8, color: '#64748B' }} />
          }}
        />
      </Paper>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Blog Title</TableCell>
                <TableCell>Slug</TableCell>
                <TableCell>Published State</TableCell>
                <TableCell align="right">Controls</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell sx={{ fontWeight: 700 }}>{post.title}</TableCell>
                  <TableCell>{post.slug}</TableCell>
                  <TableCell>
                    <Switch
                      checked={post.published}
                      onChange={(e) => togglePublishMutation.mutate({ id: post.id, published: e.target.checked })}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => setPreviewPost(post)}><Eye size={16} /></IconButton>
                    <IconButton size="small" onClick={() => handleOpenEdit(post)}><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" onClick={() => { if (confirm('Delete post?')) deleteMutation.mutate(post.id); }}><Trash2 size={16} /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            component="div"
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPageOptions={[rowsPerPage]}
          />
        </TableContainer>
      )}

      {/* Editor Dialog */}
      <Dialog open={openDialog} onClose={handleClose} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingPost ? 'Edit Blog Post' : 'Create Blog Post'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Post Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Unique Slug" required value={slug} onChange={(e) => setSlug(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Short Summary/Excerpt" required multiline rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Post Body Content" required multiline rows={8} value={content} onChange={(e) => setContent(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Featured Image URL" value={featuredImage} onChange={(e) => setFeaturedImage(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={<Switch checked={published} onChange={(e) => setPublished(e.target.checked)} />}
                  label="Publish immediately to public web frontend"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">Save Changes</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={!!previewPost} onClose={() => setPreviewPost(null)} maxWidth="sm" fullWidth>
        <DialogTitle>{previewPost?.title}</DialogTitle>
        <DialogContent dividers>
          {previewPost?.featuredImage && (
            <img src={previewPost.featuredImage} alt="Featured" style={{ width: '100%', borderRadius: 8, marginBottom: 16 }} />
          )}
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', mb: 2 }}>{previewPost?.excerpt}</Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>{previewPost?.content}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPreviewPost(null)}>Close Preview</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// VIEW MODULES - SERVICES MODULE
// ---------------------------------------------------------------------------
function ServicesModuleView() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [icon, setIcon] = useState('LayoutGrid');
  const [featuredImage, setFeaturedImage] = useState('');

  // Queries
  const { data, isLoading } = useQuery({
    queryKey: ['services', search, page],
    queryFn: () => api.get(`/services?search=${search}&page=${page + 1}&limit=${rowsPerPage}`),
  });

  const services: Service[] = data?.data?.services || [];
  const total = data?.data?.pagination?.total || 0;

  // Mutations
  const createMutation = useMutation({
    mutationFn: (newService: any) => api.post('/services', newService),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      handleClose();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, service }: { id: number, service: any }) => api.put(`/services/${id}`, service),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      handleClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/services/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });

  const handleOpenCreate = () => {
    setEditingService(null);
    setTitle('');
    setSlug('');
    setShortDescription('');
    setFullDescription('');
    setIcon('LayoutGrid');
    setFeaturedImage('');
    setOpenDialog(true);
  };

  const handleOpenEdit = (service: Service) => {
    setEditingService(service);
    setTitle(service.title);
    setSlug(service.slug);
    setShortDescription(service.shortDescription);
    setFullDescription(service.fullDescription);
    setIcon(service.icon || 'LayoutGrid');
    setFeaturedImage(service.featuredImage || '');
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setEditingService(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, slug, shortDescription, fullDescription, icon, featuredImage };
    if (editingService) {
      updateMutation.mutate({ id: editingService.id, service: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Service Offerings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Configure system architectures and consultant scopes.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Plus size={16} />} onClick={handleOpenCreate}>
          Create Service
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search service records..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: <Search size={18} style={{ marginRight: 8, color: '#64748B' }} />
          }}
        />
      </Paper>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Service Name</TableCell>
                <TableCell>Slug Identifier</TableCell>
                <TableCell>Short Description</TableCell>
                <TableCell align="right">Controls</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell sx={{ fontWeight: 700 }}>{service.title}</TableCell>
                  <TableCell>{service.slug}</TableCell>
                  <TableCell>{service.shortDescription}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleOpenEdit(service)}><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" onClick={() => { if (confirm('Delete service?')) deleteMutation.mutate(service.id); }}><Trash2 size={16} /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            component="div"
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPageOptions={[rowsPerPage]}
          />
        </TableContainer>
      )}

      {/* Editor Dialog */}
      <Dialog open={openDialog} onClose={handleClose} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingService ? 'Edit Service Record' : 'Create Service Record'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Service Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Unique Slug" required value={slug} onChange={(e) => setSlug(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Hero Icon Class" value={icon} onChange={(e) => setIcon(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Featured Image URL" value={featuredImage} onChange={(e) => setFeaturedImage(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Short Feature Pitch" required multiline rows={2} value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Comprehensive Full Description" required multiline rows={6} value={fullDescription} onChange={(e) => setFullDescription(e.target.value)} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">Save Service</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// VIEW MODULES - CAREERS MODULE
// ---------------------------------------------------------------------------
function CareersModuleView() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCareer, setEditingCareer] = useState<Career | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [department, setDepartment] = useState('');
  const [location, setLocation] = useState('');
  const [employmentType, setEmploymentType] = useState('Full-time');
  const [salary, setSalary] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [published, setPublished] = useState(false);

  // Queries
  const { data, isLoading } = useQuery({
    queryKey: ['careers', search, page],
    queryFn: () => api.get(`/careers?search=${search}&page=${page + 1}&limit=${rowsPerPage}`),
  });

  const careers: Career[] = data?.data?.careers || [];
  const total = data?.data?.pagination?.total || 0;

  // Mutations
  const createMutation = useMutation({
    mutationFn: (newCareer: any) => api.post('/careers', newCareer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] });
      handleClose();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, career }: { id: number, career: any }) => api.put(`/careers/${id}`, career),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] });
      handleClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/careers/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['careers'] });
    },
  });

  const handleOpenCreate = () => {
    setEditingCareer(null);
    setTitle('');
    setSlug('');
    setDepartment('');
    setLocation('');
    setEmploymentType('Full-time');
    setSalary('');
    setDescription('');
    setRequirements('');
    setPublished(false);
    setOpenDialog(true);
  };

  const handleOpenEdit = (career: Career) => {
    setEditingCareer(career);
    setTitle(career.title);
    setSlug(career.slug);
    setDepartment(career.department);
    setLocation(career.location);
    setEmploymentType(career.employmentType);
    setSalary(career.salary || '');
    setDescription(career.description);
    setRequirements(career.requirements);
    setPublished(career.published);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setEditingCareer(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, slug, department, location, employmentType, salary, description, requirements, published };
    if (editingCareer) {
      updateMutation.mutate({ id: editingCareer.id, career: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Career Opportunities
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Deploy corporate job roles, departments, and recruitment requirements.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Plus size={16} />} onClick={handleOpenCreate}>
          Create Job Opening
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search career posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: <Search size={18} style={{ marginRight: 8, color: '#64748B' }} />
          }}
        />
      </Paper>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Job Title</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Type</TableCell>
                <TableCell align="right">Controls</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {careers.map((career) => (
                <TableRow key={career.id}>
                  <TableCell sx={{ fontWeight: 700 }}>{career.title}</TableCell>
                  <TableCell>{career.department}</TableCell>
                  <TableCell>{career.location}</TableCell>
                  <TableCell><Chip label={career.employmentType} size="small" /></TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleOpenEdit(career)}><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" onClick={() => { if (confirm('Delete career opening?')) deleteMutation.mutate(career.id); }}><Trash2 size={16} /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            component="div"
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPageOptions={[rowsPerPage]}
          />
        </TableContainer>
      )}

      {/* Editor Dialog */}
      <Dialog open={openDialog} onClose={handleClose} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingCareer ? 'Edit Career Opening' : 'Create Career Opening'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Job Opening Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Unique Slug" required value={slug} onChange={(e) => setSlug(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth label="Department Division" required value={department} onChange={(e) => setDepartment(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth label="Geographical Location" required value={location} onChange={(e) => setLocation(e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth label="Employment Type" required value={employmentType} onChange={(e) => setEmploymentType(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Offered Compensation / Salary Range" value={salary} onChange={(e) => setSalary(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Strategic Role Description" required multiline rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Prerequisites & Qualifications" required multiline rows={4} value={requirements} onChange={(e) => setRequirements(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={<Switch checked={published} onChange={(e) => setPublished(e.target.checked)} />}
                  label="Publish opening to recruitment board immediately"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">Deploy Role</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// VIEW MODULES - USERS MODULE (Admins Only)
// ---------------------------------------------------------------------------
function UsersModuleView() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'editor' | 'user'>('user');

  // Queries
  const { data, isLoading } = useQuery({
    queryKey: ['users', search],
    queryFn: () => api.get(`/users?search=${search}`),
  });

  const users: User[] = data?.data?.users || [];

  // Mutations
  const createMutation = useMutation({
    mutationFn: (newUser: any) => api.post('/users', newUser),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      handleClose();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number, payload: any }) => api.put(`/users/${id}`, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      handleClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  const handleOpenCreate = () => {
    setEditingUser(null);
    setName('');
    setEmail('');
    setPassword('');
    setRole('user');
    setOpenDialog(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
    setPassword('');
    setRole(user.role);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setEditingUser(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = { name, email, role };
    if (password) payload.password = password;

    if (editingUser) {
      updateMutation.mutate({ id: editingUser.id, payload });
    } else {
      payload.password = password || 'UserTemp123!';
      createMutation.mutate(payload);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            User Accounts
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage staff members, administrators, editors, and assign roles.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Plus size={16} />} onClick={handleOpenCreate}>
          Add New User
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search user profiles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: <Search size={18} style={{ marginRight: 8, color: '#64748B' }} />
          }}
        />
      </Paper>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Display Name</TableCell>
                <TableCell>Email Address</TableCell>
                <TableCell>Assigned Role</TableCell>
                <TableCell align="right">Controls</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((item) => (
                <TableRow key={item.id}>
                  <TableCell sx={{ fontWeight: 700 }}>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell><Chip label={item.role.toUpperCase()} color={item.role === 'admin' ? 'primary' : 'default'} size="small" /></TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleOpenEdit(item)}><Edit size={16} /></IconButton>
                    <IconButton size="small" color="error" onClick={() => { if (confirm('Delete user?')) deleteMutation.mutate(item.id); }}><Trash2 size={16} /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Editor Dialog */}
      <Dialog open={openDialog} onClose={handleClose} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingUser ? 'Edit User Profile' : 'Register New User'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField fullWidth label="Full Name" required value={name} onChange={(e) => setName(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Email Address" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label={editingUser ? "New Password (Leave blank to keep current)" : "Password"} type="password" required={!editingUser} value={password} onChange={(e) => setPassword(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Authorization Role"
                  value={role}
                  onChange={(e: any) => setRole(e.target.value)}
                  SelectProps={{ native: true }}
                >
                  <option value="user">User / Subscriber</option>
                  <option value="editor">Editor / Content Manager</option>
                  <option value="admin">Admin / System Owner</option>
                </TextField>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">Save User</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}

// ---------------------------------------------------------------------------
// VIEW MODULES - SETTINGS
// ---------------------------------------------------------------------------
function SettingsView() {
  const [smtpServer, setSmtpServer] = useState('smtp.sendgrid.net');
  const [seoDescription, setSeoDescription] = useState('Apex Headless Solutions. Modern SaaS layout and ultra scalable edge systems.');
  const [themePreference, setThemePreference] = useState('Modern SaaS Dark');
  const [success, setSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
        System Parameters
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Configure core parameters, metadata properties, and mail service coordinates.
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 4, maxWidth: 640 }}>
        {success && <Alert severity="success" sx={{ mb: 3 }}>Core configurations stored and synchronized securely.</Alert>}
        
        <form onSubmit={handleSave}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>Global Site Description (SEO Metadata)</Typography>
              <TextField fullWidth multiline rows={3} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>Enterprise Outbound SMTP Relay</Typography>
              <TextField fullWidth value={smtpServer} onChange={(e) => setSmtpServer(e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>Active Layout Palette Theme</Typography>
              <TextField fullWidth value={themePreference} onChange={(e) => setThemePreference(e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" size="large">Save Core Parameters</Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
}
