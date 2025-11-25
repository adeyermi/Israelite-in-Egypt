import React, { useState } from 'react';
import { CheckCircle, Circle, Clock, AlertCircle, Zap } from 'lucide-react';

const ProductionKickoff = () => {
  const [tasks, setTasks] = useState({
    setup: [
      { id: 1, task: "Run folder structure command", done: false, priority: "high" },
      { id: 2, task: "Sign up for Midjourney ($30/month)", done: false, priority: "high" },
      { id: 3, task: "Sign up for Runway ML ($76/month)", done: false, priority: "high" },
      { id: 4, task: "Sign up for ElevenLabs ($22/month)", done: false, priority: "medium" },
      { id: 5, task: "Download DaVinci Resolve (FREE)", done: false, priority: "medium" },
      { id: 6, task: "Create production schedule spreadsheet", done: false, priority: "medium" }
    ],
    week1: [
      { id: 7, task: "Generate Joseph character reference (3 angles)", done: false, priority: "high" },
      { id: 8, task: "Generate multicolored coat design (hero prop)", done: false, priority: "high" },
      { id: 9, task: "Generate Jacob character reference", done: false, priority: "high" },
      { id: 10, task: "Generate 11 brothers (batch generate)", done: false, priority: "medium" },
      { id: 11, task: "Generate Benjamin (age 10)", done: false, priority: "medium" },
      { id: 12, task: "Create Jacob's tent interior", done: false, priority: "high" },
      { id: 13, task: "Create desert landscape references", done: false, priority: "medium" },
      { id: 14, task: "Create wheat field environment", done: false, priority: "medium" },
      { id: 15, task: "Create the pit/cistern design", done: false, priority: "high" }
    ],
    week2: [
      { id: 16, task: "Storyboard Scene 1: Dream sequence (5 shots)", done: false, priority: "high" },
      { id: 17, task: "Storyboard Scene 2: Coat presentation (4 shots)", done: false, priority: "high" },
      { id: 18, task: "Storyboard Scene 3: Brothers' jealousy (3 shots)", done: false, priority: "medium" },
      { id: 19, task: "Storyboard Scene 4-5: Dream sharing (6 shots)", done: false, priority: "medium" },
      { id: 20, task: "Storyboard Scene 6: Night conspiracy (4 shots)", done: false, priority: "high" },
      { id: 21, task: "Storyboard Scene 7-8: Joseph departs (5 shots)", done: false, priority: "medium" },
      { id: 22, task: "Storyboard Scene 9-10: Betrayal & pit (8 shots)", done: false, priority: "high" },
      { id: 23, task: "Storyboard Scene 11-13: Sale & departure (6 shots)", done: false, priority: "high" }
    ],
    testScene: [
      { id: 24, task: "Pick ONE scene to produce fully (recommend: coat scene)", done: false, priority: "critical" },
      { id: 25, task: "Generate all shots for test scene", done: false, priority: "critical" },
      { id: 26, task: "Animate test scene with Runway", done: false, priority: "critical" },
      { id: 27, task: "Record dialogue for test scene", done: false, priority: "critical" },
      { id: 28, task: "Edit test scene in DaVinci Resolve", done: false, priority: "critical" },
      { id: 29, task: "TIME the test scene - does it match script?", done: false, priority: "critical" },
      { id: 30, task: "DECISION: Keep 15min or expand to 20-25min?", done: false, priority: "critical" }
    ]
  });

  const toggleTask = (section, id) => {
    setTasks(prev => ({
      ...prev,
      [section]: prev[section].map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    }));
  };

  const getProgress = (section) => {
    const completed = tasks[section].filter(t => t.done).length;
    const total = tasks[section].length;
    return Math.round((completed / total) * 100);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'critical': return 'text-red-600 font-bold';
      case 'high': return 'text-orange-600';
      case 'medium': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'critical': return <Zap className="w-4 h-4 text-red-500" />;
      case 'high': return <AlertCircle className="w-4 h-4 text-orange-500" />;
      default: return <Clock className="w-4 h-4 text-blue-500" />;
    }
  };

  const sections = [
    { key: 'setup', title: '🚀 IMMEDIATE: Setup & Tools', subtitle: 'Do this TODAY' },
    { key: 'week1', title: '📅 Week 1: Character & Environment Design', subtitle: 'Days 1-7' },
    { key: 'week2', title: '🎨 Week 2: Storyboard Generation', subtitle: 'Days 8-14' },
    { key: 'testScene', title: '⚡ CRITICAL: Test Scene Production', subtitle: 'Before full production!' }
  ];

  const totalProgress = Math.round(
    (Object.values(tasks).flat().filter(t => t.done).length / 
     Object.values(tasks).flat().length) * 100
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-2">
              🎬 PRODUCTION STARTED!
            </h1>
            <p className="text-xl text-gray-600 mb-4">The Dreamer - Episode 1</p>
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-700">Overall Progress</span>
                <span className="text-2xl font-bold text-purple-600">{totalProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${totalProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Production Phases */}
        {sections.map(section => (
          <div key={section.key} className="bg-white rounded-lg shadow-xl mb-6 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">{section.title}</h2>
                  <p className="text-purple-100">{section.subtitle}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{getProgress(section.key)}%</div>
                  <div className="text-sm">
                    {tasks[section.key].filter(t => t.done).length} / {tasks[section.key].length} tasks
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-3">
              {tasks[section.key].map(task => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(section.key, task.id)}
                  className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all ${
                    task.done 
                      ? 'bg-green-50 border-2 border-green-300' 
                      : 'bg-gray-50 border-2 border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {task.done ? (
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                  
                  <div className="flex-1">
                    <span className={`${task.done ? 'line-through text-gray-500' : 'text-gray-800'} font-medium`}>
                      {task.task}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {getPriorityIcon(task.priority)}
                    <span className={`text-xs uppercase ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Quick Start Guide */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">⚡ START HERE - Next 60 Minutes:</h3>
          <ol className="space-y-3 text-lg">
            <li className="flex items-start gap-3">
              <span className="font-bold bg-white text-orange-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">1</span>
              <span>Run the folder structure command to organize your project</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold bg-white text-orange-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">2</span>
              <span>Sign up for Midjourney (you need this first!)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold bg-white text-orange-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">3</span>
              <span>Generate your first character: Joseph (age 17, Middle Eastern, curly hair, earnest expression)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold bg-white text-orange-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">4</span>
              <span>Save successful generations in "01_Character_References" folder</span>
            </li>
          </ol>
        </div>

        {/* Pro Tips */}
        <div className="bg-white rounded-lg shadow-xl p-6 mt-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Pro Tips for Success:</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✅ <strong>Generate in batches</strong> - Do all character refs in one session for consistency</li>
            <li>✅ <strong>Save EVERYTHING</strong> - Even rejected versions might be useful later</li>
            <li>✅ <strong>Test early</strong> - Produce one full scene BEFORE doing all 13 scenes</li>
            <li>✅ <strong>Time your test</strong> - This will tell you if 15min is realistic</li>
            <li>✅ <strong>Don't chase perfection</strong> - Good enough and done beats perfect and never finished</li>
            <li>⚠️ <strong>Budget alert</strong> - Runway video generation eats credits fast. Generate wisely!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductionKickoff;