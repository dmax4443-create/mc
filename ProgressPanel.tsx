import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity, Zap, Hash, Clock, AlertTriangle } from 'lucide-react';

interface ProgressPanelProps {
  checkedCount: number;
  totalCount: number;
  currentUsername: string;
  currentLength: number;
  checkSpeed: number;
  isRunning: boolean;
  isRateLimited?: boolean;
  rateLimitCooldown?: number;
}

export function ProgressPanel({
  checkedCount,
  totalCount,
  currentUsername,
  currentLength,
  checkSpeed,
  isRunning,
  isRateLimited = false,
  rateLimitCooldown = 0
}: ProgressPanelProps) {
  const progress = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;
  const estimatedTimeLeft = checkSpeed > 0 
    ? Math.ceil((totalCount - checkedCount) / checkSpeed)
    : 0;

  const formatTime = (minutes: number): string => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours < 24) return `${hours}h ${mins}m`;
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  };

  return (
    <Card className="bg-card/50 backdrop-blur border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Activity className="h-5 w-5 text-primary" />
          Search Progress
          {isRateLimited && (
            <span className="ml-auto flex items-center gap-1 text-sm text-destructive animate-pulse">
              <AlertTriangle className="h-4 w-4" />
              Rate Limited - {rateLimitCooldown}s
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-mono text-primary">{progress.toFixed(2)}%</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background/30 rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Hash className="h-3 w-3" />
              Checked
            </div>
            <div className="font-mono text-xl font-bold text-foreground">
              {checkedCount.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">
              of {totalCount.toLocaleString()}
            </div>
          </div>

          <div className="bg-background/30 rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Zap className="h-3 w-3" />
              Speed
            </div>
            <div className={`font-mono text-xl font-bold ${isRateLimited ? 'text-destructive' : 'text-foreground'}`}>
              {isRateLimited ? 'Paused' : checkSpeed}
            </div>
            <div className="text-xs text-muted-foreground">
              {isRateLimited ? 'cooling down' : 'names/min'}
            </div>
          </div>
        </div>

        {isRunning && (
          <>
            <div className="bg-background/30 rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                Estimated Time Left
              </div>
              <div className="font-mono text-lg font-bold text-foreground">
                {formatTime(estimatedTimeLeft)}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">Currently checking ({currentLength} chars)</div>
              <div className={`font-mono text-2xl font-bold truncate ${isRateLimited ? 'text-muted-foreground' : 'text-primary animate-pulse'}`}>
                {currentUsername || '...'}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
