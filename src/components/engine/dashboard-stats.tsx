"use client";

import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, Users, Zap, Activity, Database, ArrowDownRight, TrendingUp, TrendingDown } from "lucide-react";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from "chart.js";
import { Line, Bar } from "react-chartjs-2";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

// Remove the scroll hook as we're making the component itself scrollable
// const useScroll = () => {
//   const [scrolled, setScrolled] = useState(false);
  
//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollPosition = window.scrollY;
//       if (scrollPosition > 50) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };
    
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);
  
//   return scrolled;
// };

// type StatCardProps = {
//   title: string;
//   value: string;
//   description: string;
//   trend?: string;
//   trendUp?: boolean;
//   icon: React.ReactNode;
// };

// Comment out the unused StatCard variable (around line 42)
// const StatCard = ({ title, value, description, trend, trendUp, icon }: StatCardProps) => (
//   <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow">
//     <CardHeader className="flex flex-row items-center justify-between pb-2">
//       <CardTitle className="text-sm font-medium text-white/80">{title}</CardTitle>
//       <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white/10">
//         {icon}
//       </div>
//     </CardHeader>
//     <CardContent>
//       <div className="text-2xl font-bold">{value}</div>
//       <CardDescription className="text-xs flex items-center mt-1 text-white/60">
//         {description}
//         {trend && (
//           <span className={`ml-2 flex items-center text-xs ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
//             {trend}
//             {trendUp ? (
//               <ArrowUpRight className="h-3 w-3 ml-1" />
//             ) : (
//               <ArrowDownRight className="h-3 w-3 ml-1" />
//             )}
//           </span>
//         )}
//       </CardDescription>
//     </CardContent>
//   </Card>
// );

// Analytics charts with proper gradients
const APIUsageChart = () => {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [apiData, setApiData] = useState([0.5, 0.8, 1.2, 1.4, 1.1, 1.3, 1.8, 2.2, 2.1, 2.4, 2.8, 3.1]);
  
  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setApiData(prevData => {
        return prevData.map(value => {
          // Add small random variations to simulate live data
          const change = (Math.random() - 0.5) * 0.2;
          const newValue = Math.max(0.1, value + change);
          return Number(newValue.toFixed(2));
        });
      });
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);
  
  const data = {
    labels,
    datasets: [
      {
        label: 'API Calls (millions)',
        data: apiData,
        borderColor: '#22c55e',
        backgroundColor: (context: { chart: { ctx: CanvasRenderingContext2D } }) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(34, 197, 94, 0.5)');
          gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#22c55e',
        pointBorderColor: '#121212',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 800,
      easing: 'easeOutQuart' as const,
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="h-[300px] w-full">
      <Line data={data} options={options} />
    </div>
  );
};

const ErrorRateChart = () => {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [errorData, setErrorData] = useState([4.2, 3.8, 3.5, 3.2, 3.1, 3.4, 3.0, 2.7, 2.5, 2.3, 2.4, 2.1]);
  
  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setErrorData(prevData => {
        return prevData.map(value => {
          // Add small random variations to simulate live data
          const change = (Math.random() - 0.5) * 0.3;
          const newValue = Math.max(0.1, value + change);
          return Number(newValue.toFixed(2));
        });
      });
    }, 2500); // Different interval for varied animation timing
    
    return () => clearInterval(interval);
  }, []);
  
  const data = {
    labels,
    datasets: [
      {
        label: 'Error Rate (%)',
        data: errorData,
        borderColor: '#ef4444',
        backgroundColor: (context: { chart: { ctx: CanvasRenderingContext2D } }) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(239, 68, 68, 0.5)');
          gradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#ef4444',
        pointBorderColor: '#121212',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 800,
      easing: 'easeOutQuart' as const,
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="h-[300px] w-full">
      <Line data={data} options={options} />
    </div>
  );
};

const UsageByEndpointChart = () => {
  const labels = ['Auth', 'Users', 'Products', 'Orders', 'Payments', 'Analytics', 'Reports'];
  const [usageData, setUsageData] = useState([28, 22, 15, 12, 10, 8, 5]);
  
  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setUsageData(prevData => {
        return prevData.map(value => {
          // Add small random variations to simulate live data
          const change = (Math.random() - 0.5) * 2;
          const newValue = Math.max(1, value + change);
          return Math.floor(newValue);
        });
      });
    }, 3000); // Even longer interval
    
    return () => clearInterval(interval);
  }, []);
  
  const data = {
    labels,
    datasets: [
      {
        label: 'Usage by Endpoint (%)',
        data: usageData,
        backgroundColor: (context: { chart: { ctx: CanvasRenderingContext2D } }) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)');
          gradient.addColorStop(1, 'rgba(59, 130, 246, 0.2)');
          return gradient;
        },
        borderWidth: 0,
        borderRadius: 4,
        hoverBackgroundColor: '#3b82f6',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 800,
      easing: 'easeOutQuart' as const,
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="h-[300px] w-full">
      <Bar data={data} options={options} />
    </div>
  );
};

// Real-time counter simulation
const LiveCounter = ({ value, interval = 5000, formatter = (val: number) => val.toLocaleString() }: {
  value: number;
  interval?: number;
  formatter?: (val: number) => string;
}) => {
  const [count, setCount] = useState(value);
  const baseValue = useRef(value);
  
  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate small random variations in the counter
      const change = Math.random() * 0.05; // 0-5% change
      const direction = Math.random() > 0.7 ? 1 : -1; // 70% chance of increasing
      const variation = Math.floor(baseValue.current * change * direction);
      const newValue = Math.max(0, baseValue.current + variation);
      setCount(newValue);
    }, interval);
    
    return () => clearInterval(timer);
  }, [interval]);
  
  return <div className="text-2xl font-bold transition-all duration-500">{formatter(count)}</div>;
};

export function DashboardStats() {
  const [isClient, setIsClient] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Only render charts on client-side to avoid hydration issues
  useEffect(() => {
    setIsClient(true);
    
    // Add CSS to hide WebKit scrollbar
    if (containerRef.current) {
      const style = document.createElement('style');
      style.textContent = `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      <div 
        ref={containerRef}
        className="overflow-auto h-[calc(100vh-100px)] pr-2 scrollbar-hide hide-scrollbar"
        style={{ 
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none' 
        }}
      >
        <div className="space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-white/80">API Requests</CardTitle>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white/10">
                  <Activity className="h-4 w-4 text-blue-400" />
                </div>
              </CardHeader>
              <CardContent>
                {isClient && <LiveCounter value={856249} formatter={(val) => val.toLocaleString()} interval={3000} />}
                <CardDescription className="text-xs flex items-center mt-1 text-white/60">
                  Total calls this month
                  <span className="ml-2 flex items-center text-xs text-green-400">
                    +12.3%
                    <ArrowUpRight className="h-3 w-3 ml-1" />
                  </span>
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-white/80">Active Users</CardTitle>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white/10">
                  <Users className="h-4 w-4 text-purple-400" />
                </div>
              </CardHeader>
              <CardContent>
                {isClient && <LiveCounter value={23564} formatter={(val) => val.toLocaleString()} interval={4000} />}
                <CardDescription className="text-xs flex items-center mt-1 text-white/60">
                  Unique sessions today
                  <span className="ml-2 flex items-center text-xs text-green-400">
                    +5.7%
                    <ArrowUpRight className="h-3 w-3 ml-1" />
                  </span>
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-white/80">Avg Response Time</CardTitle>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white/10">
                  <Zap className="h-4 w-4 text-yellow-400" />
                </div>
              </CardHeader>
              <CardContent>
                {isClient && <LiveCounter 
                  value={124} 
                  formatter={(val) => `${val}ms`} 
                  interval={1500} 
                />}
                <CardDescription className="text-xs flex items-center mt-1 text-white/60">
                  Last 24 hours
                  <span className="ml-2 flex items-center text-xs text-green-400">
                    -18.2%
                    <ArrowUpRight className="h-3 w-3 ml-1" />
                  </span>
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-white/80">Database Queries</CardTitle>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white/10">
                  <Database className="h-4 w-4 text-green-400" />
                </div>
              </CardHeader>
              <CardContent>
                {isClient && <LiveCounter 
                  value={1200000} 
                  formatter={(val) => val >= 1000000 ? `${(val/1000000).toFixed(1)}M` : val.toLocaleString()} 
                  interval={2500} 
                />}
                <CardDescription className="text-xs flex items-center mt-1 text-white/60">
                  Total queries today
                  <span className="ml-2 flex items-center text-xs text-red-400">
                    +3.1%
                    <ArrowDownRight className="h-3 w-3 ml-1" />
                  </span>
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          
          {/* Analytics Charts Section */}
          {isClient && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow p-4">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold text-white">API Usage Growth</CardTitle>
                    <TrendingUp className="h-5 w-5 text-green-400" />
                  </div>
                  <CardDescription className="text-white/60">Monthly API calls over the last year</CardDescription>
                </CardHeader>
                <CardContent>
                  <APIUsageChart />
                </CardContent>
              </Card>
              
              <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow p-4">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold text-white">Error Rate</CardTitle>
                    <TrendingDown className="h-5 w-5 text-red-400" />
                  </div>
                  <CardDescription className="text-white/60">Decreasing error rate indicates improved stability</CardDescription>
                </CardHeader>
                <CardContent>
                  <ErrorRateChart />
                </CardContent>
              </Card>
              
              <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow p-4 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-white">Endpoint Usage Distribution</CardTitle>
                  <CardDescription className="text-white/60">Most frequently accessed API endpoints</CardDescription>
                </CardHeader>
                <CardContent>
                  <UsageByEndpointChart />
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 