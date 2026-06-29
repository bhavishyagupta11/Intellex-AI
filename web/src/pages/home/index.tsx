import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Routes } from '@/routes';
import {
  Activity,
  Cpu,
  Database,
  FileText,
  HardDrive,
  MessageSquare,
  UploadCloud,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 space-y-4 p-8 pt-6 h-full overflow-y-auto">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link to={Routes.Datasets}>
              <UploadCloud className="mr-2 h-4 w-4" /> Quick Upload
            </Link>
          </Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-bg-card border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Knowledge Bases
            </CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-bg-card border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14</div>
            <p className="text-xs text-muted-foreground">+3 from last week</p>
          </CardContent>
        </Card>
        <Card className="bg-bg-card border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              AI Conversations
            </CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">48</div>
            <p className="text-xs text-muted-foreground">+12 since yesterday</p>
          </CardContent>
        </Card>
        <Card className="bg-bg-card border-border/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Usage</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2 GB</div>
            <p className="text-xs text-muted-foreground">Of 50 GB available</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-bg-card border-border/40">
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <FileText className="h-9 w-9 text-muted-foreground p-2 bg-muted rounded-full mr-4" />
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Q1 Financial Report.pdf
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Uploaded 2 hours ago
                  </p>
                </div>
                <div className="ml-auto font-medium text-sm text-state-success">
                  Parsed
                </div>
              </div>
              <div className="flex items-center">
                <FileText className="h-9 w-9 text-muted-foreground p-2 bg-muted rounded-full mr-4" />
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Employee Handbook 2026.docx
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Uploaded yesterday
                  </p>
                </div>
                <div className="ml-auto font-medium text-sm text-state-success">
                  Parsed
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3 bg-bg-card border-border/40">
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center">
              <Cpu className="h-5 w-5 text-muted-foreground mr-3" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">AI Engine</p>
              </div>
              <div className="ml-auto font-medium text-sm text-state-success">
                Online
              </div>
            </div>
            <div className="flex items-center">
              <Activity className="h-5 w-5 text-muted-foreground mr-3" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  Processing Queue
                </p>
              </div>
              <div className="ml-auto font-medium text-sm">0 Items</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;
