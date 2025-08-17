import React from 'react';
import { X, Clock, CheckCircle, Target, TrendingUp } from 'lucide-react';
import { useTodo } from '../../contexts/TodoContext';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StatsModal({ isOpen, onClose }: StatsModalProps) {
  const { state } = useTodo();
  const { dailyStats, sessions, completedTasks } = state;

  if (!isOpen) return null;

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const totalFocusTime = Math.round(dailyStats.focusTime);
  const avgSessionLength = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, session) => acc + session.duration, 0) / sessions.length)
    : 0;

  const todaysSessions = sessions.filter(session => 
    isSameDay(session.startTime, new Date())
  ).length;

  const weeklyData = weekDays.map(day => {
    const daysSessions = sessions.filter(session => 
      isSameDay(session.startTime, day)
    );
    return {
      day: format(day, 'E'),
      sessions: daysSessions.length,
      focusTime: daysSessions.reduce((acc, session) => acc + session.duration, 0)
    };
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-red-50 p-4 rounded-xl text-center">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-red-600">{dailyStats.pomodorosCompleted}</div>
            <div className="text-sm text-gray-600">Pomodoros Today</div>
          </div>

          <div className="bg-green-50 p-4 rounded-xl text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-green-600">{dailyStats.tasksCompleted}</div>
            <div className="text-sm text-gray-600">Tasks Done</div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-blue-600">{totalFocusTime}m</div>
            <div className="text-sm text-gray-600">Focus Time</div>
          </div>

          <div className="bg-purple-50 p-4 rounded-xl text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-purple-600">{avgSessionLength}m</div>
            <div className="text-sm text-gray-600">Avg Session</div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">This Week's Activity</h3>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-end justify-between h-32 space-x-2">
              {weeklyData.map((day, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gray-200 rounded-t relative" style={{ height: '100px' }}>
                    <div 
                      className="bg-red-500 rounded-t absolute bottom-0 left-0 right-0 transition-all duration-500"
                      style={{ 
                        height: `${Math.max(8, (day.sessions / Math.max(...weeklyData.map(d => d.sessions)) || 1) * 100)}%` 
                      }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-2">{day.day}</div>
                  <div className="text-xs font-medium text-gray-900">{day.sessions}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            {dailyStats.pomodorosCompleted >= 1 && (
              <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🍅</span>
                </div>
                <div>
                  <div className="font-medium text-gray-900">First Pomodoro!</div>
                  <div className="text-sm text-gray-600">You completed your first focus session</div>
                </div>
              </div>
            )}

            {dailyStats.tasksCompleted >= 1 && (
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">Task Crusher!</div>
                  <div className="text-sm text-gray-600">You completed your first task</div>
                </div>
              </div>
            )}

            {dailyStats.pomodorosCompleted >= 4 && (
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🏆</span>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Productivity Master!</div>
                  <div className="text-sm text-gray-600">You completed 4+ pomodoros in one day</div>
                </div>
              </div>
            )}

            {todaysSessions === 0 && dailyStats.tasksCompleted === 0 && (
              <div className="text-center py-6 text-gray-500">
                <div className="text-4xl mb-2">🌱</div>
                <p>Start your first pomodoro to see achievements here!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}