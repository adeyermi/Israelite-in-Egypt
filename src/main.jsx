import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Storyboard = () => {
  const [currentScene, setCurrentScene] = useState(0);

  const scenes = [
    {
      title: "COLD OPEN - Dream Sequence",
      time: "0:00-1:00",
      description: "Joseph's prophetic dream of the sheaves",
      shot: "Wide shot transitioning to close-up",
      visual: "Dark background with golden wheat sheaves. One sheaf glows and rises while eleven bow down around it.",
      action: "Dream ethereal quality - soft focus, golden light intensifying",
      audio: "Narrator VO: 'Before the Exodus... there was a boy with dreams'",
      notes: "Use slow motion, mystical atmosphere"
    },
    {
      title: "The Coat Presentation",
      time: "1:00-2:00",
      description: "Jacob gives Joseph the multicolored coat",
      shot: "Medium two-shot, then close-up on coat",
      visual: "Interior tent, warm lamp light. Jacob holds up vibrant, ornate coat with rich colors - blues, purples, reds, gold threading.",
      action: "Joseph's face lights up as he tries it on. Camera catches brothers watching through tent opening - their faces in shadow.",
      audio: "Jacob: 'You are destined for greatness' - brothers' silence speaks volumes",
      notes: "Contrast warm interior with dark exterior where brothers watch"
    },
    {
      title: "Brothers' Jealousy",
      time: "2:30-3:00",
      description: "Brothers react to the coat outside tent",
      shot: "Group shot of four brothers, tight framing",
      visual: "Dusty exterior, harsh daylight. Brothers in simple work clothes covered in dirt and sweat. Simeon's jaw clenched, Judah's calculating stare.",
      action: "Simeon spits on ground. Levi crosses arms. Judah's eyes narrow as Joseph exits wearing the coat.",
      audio: "Simeon: 'That's what princes wear' - bitter, seething",
      notes: "Show visual contrast - their rags vs his royal garment"
    },
    {
      title: "The Dream Sharing",
      time: "3:30-4:30",
      description: "Joseph tells brothers about sheaves dream",
      shot: "Wide shot of field, then close-ups on reactions",
      visual: "Open field, brothers working with wheat. Joseph animated and oblivious, brothers frozen mid-work.",
      action: "Gad drops his tools. Naphtali turns slowly with dangerous look. Joseph doesn't notice the shift in energy.",
      audio: "Joseph: 'And yours all bowed!' - excited. Gad: 'So you'll rule over us?' - threatening",
      notes: "Show Joseph's innocence vs brothers' rage building"
    },
    {
      title: "The Second Dream",
      time: "4:30-5:00",
      description: "Evening meal - sun, moon, and stars dream",
      shot: "Wide dinner circle, then individual reaction shots",
      visual: "Night scene, firelight flickering on faces. Family gathered, tension visible in body language.",
      action: "Joseph stands excitedly. Everyone freezes. Even Jacob's face darkens. Brothers half-rise from seats.",
      audio: "Joseph: 'Sun, moon, and eleven stars bowed to me!' Jacob: 'What?!' - first time he rebukes Joseph publicly",
      notes: "This is the breaking point - even Jacob is shocked"
    },
    {
      title: "The Dark Plot",
      time: "5:00-6:30",
      description: "Brothers conspire by firelight",
      shot: "Low angle, fire casting shadows on faces",
      visual: "Night exterior, isolated campfire. Faces half-lit, half in shadow - emphasizing sinister nature. Desert darkness beyond.",
      action: "Simeon leans forward aggressively. Judah's calculating expression. Reuben shifts uncomfortably. Others nod in agreement.",
      audio: "Simeon: 'He needs to disappear' Judah: 'We sell him' - cold, final",
      notes: "Use shadows to show moral darkness descending"
    },
    {
      title: "Joseph Departs",
      time: "7:30-8:00",
      description: "Jacob sends Joseph to check on brothers",
      shot: "Wide shot showing distance, then close-up on Jacob and Benjamin",
      visual: "Dawn light, camp awakening. Joseph in his coat preparing to leave. Benjamin clinging to him. Jacob watching with foreboding.",
      action: "Joseph hugs Benjamin. Jacob embraces Joseph - holding on a beat too long, as if sensing something.",
      audio: "Benjamin: 'I don't want you to go!' Jacob: 'May God protect you' - heavy with dread",
      notes: "This is their last innocent moment together - make it count"
    },
    {
      title: "The Dreamer Approaches",
      time: "9:00-9:30",
      description: "Brothers see Joseph coming",
      shot: "POV shot from brothers, then reverse on their faces",
      visual: "Distance shot - tiny figure in colorful coat approaching across barren landscape. Then close-ups of brothers' faces hardening.",
      action: "Brothers stand slowly, forming a wall. Levi smiles darkly. Simeon cracks knuckles. Judah gives the nod.",
      audio: "Levi: 'The dreamer' - dripping with contempt. Desert wind howling.",
      notes: "Build dread - audience knows what Joseph doesn't"
    },
    {
      title: "The Ambush",
      time: "10:30-12:00",
      description: "Brothers attack and strip Joseph",
      shot: "Chaotic handheld, multiple angles",
      visual: "Dust flying, struggle, coat being ripped away. Joseph's terror, brothers' fury unleashed. The beautiful coat torn and dirty.",
      action: "Joseph fights desperately. Brothers overpower him. Reuben tries to intervene but is held back. Coat stripped off violently.",
      audio: "Joseph: 'NO! Please! I'm your brother!' - raw terror. Brothers grunting, yelling.",
      notes: "Intense, visceral - show violence without being gratuitous"
    },
    {
      title: "The Pit",
      time: "12:00-13:00",
      description: "Joseph thrown into the pit",
      shot: "High angle looking down into pit, then from inside looking up",
      visual: "Deep, dark cistern. Joseph's face looking up at circle of sky. Brothers' silhouettes blocking light as they peer down.",
      action: "Joseph hits bottom hard. Scrambles to feet, reaching up. Brothers turn away. Light diminishes as they leave.",
      audio: "Joseph: 'BROTHERS! PLEASE! DON'T LEAVE ME!' - echoing, desperate. Then silence.",
      notes: "Use pit as metaphor - dreams buried, hope vanishing"
    },
    {
      title: "Guilty Silence",
      time: "13:00-13:30",
      description: "Brothers with bloody coat",
      shot: "Wide shot of brothers around fire, coat between them",
      visual: "Night. Fire burning low. Brothers sitting in circle, not looking at each other. Joseph's torn, bloodied coat in center.",
      action: "No one speaks. Simeon stares at fire. Judah examines the coat. Reuben sits apart, head in hands. Weight of what they've done settling in.",
      audio: "Only fire crackling and distant sounds of Joseph's faint cries from pit.",
      notes: "Let silence do the work - show regret without words"
    },
    {
      title: "The Sale",
      time: "14:00-14:45",
      description: "Joseph sold to Ishmaelite traders",
      shot: "Wide shot of caravan, close-ups on Joseph's face and chains",
      visual: "Dawn breaking. Caravan with camels, bells, and chains. Traders in exotic clothes. Joseph pulled from pit, confused relief turning to horror.",
      action: "Judah counts silver coins. Traders chain Joseph's hands. Joseph fights, dragged toward camels. Brothers watch, frozen.",
      audio: "Joseph: 'I'M YOUR BROTHER!' - voice breaking. Camel bells jingling. Chains rattling.",
      notes: "The moment of no return - betrayal complete"
    },
    {
      title: "The Departure",
      time: "14:45-15:00",
      description: "Joseph dragged away, brothers left with coat",
      shot: "Split screen - caravan leaving / brothers with coat",
      visual: "LEFT: Caravan moving into distance, Joseph looking back, colorful coat now in brothers' hands. RIGHT: Brothers standing motionless, coat dripping with blood.",
      action: "Joseph's screams fade. Caravan disappears into horizon. Brothers look at coat, then at each other. What have we done?",
      audio: "Joseph: 'FATHER! SOMEBODY!' - fading. Desert wind. Silence. Narrator: 'The dreamer had become a slave...'",
      notes: "End on brothers' faces - this will haunt them for years"
    }
  ];

  const nextScene = () => {
    setCurrentScene((prev) => (prev + 1) % scenes.length);
  };

  const prevScene = () => {
    setCurrentScene((prev) => (prev - 1 + scenes.length) % scenes.length);
  };

  const scene = scenes[currentScene];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">The Dreamer - Episode 1</h1>
          <p className="text-amber-700">Key Scene Storyboard</p>
        </div>

        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Scene Header */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-6 text-white">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold">{scene.title}</h2>
              <span className="text-sm bg-white/20 px-3 py-1 rounded">{scene.time}</span>
            </div>
            <p className="text-amber-100">{scene.description}</p>
          </div>

          {/* Visual Frame */}
          <div className="p-8 bg-gray-900">
            <div className="aspect-video bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg flex items-center justify-center border-4 border-gray-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 to-orange-900/20"></div>
              <div className="text-center z-10 p-8">
                <div className="text-6xl mb-4">🎬</div>
                <p className="text-white text-lg italic leading-relaxed">{scene.visual}</p>
              </div>
            </div>
          </div>

          {/* Scene Details Grid */}
          <div className="grid md:grid-cols-2 gap-6 p-8 bg-amber-50">
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-bold text-amber-900 mb-2 flex items-center">
                  <span className="text-xl mr-2">📹</span> Shot Type
                </h3>
                <p className="text-gray-700">{scene.shot}</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-bold text-amber-900 mb-2 flex items-center">
                  <span className="text-xl mr-2">🎭</span> Action
                </h3>
                <p className="text-gray-700">{scene.action}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-bold text-amber-900 mb-2 flex items-center">
                  <span className="text-xl mr-2">🎤</span> Audio/Dialogue
                </h3>
                <p className="text-gray-700 italic">{scene.audio}</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-bold text-amber-900 mb-2 flex items-center">
                  <span className="text-xl mr-2">📝</span> Director's Notes
                </h3>
                <p className="text-gray-700 font-medium">{scene.notes}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-6">
            <div className="flex justify-between items-center">
              <button
                onClick={prevScene}
                className="flex items-center gap-2 bg-white text-amber-900 px-6 py-3 rounded-lg font-semibold hover:bg-amber-100 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous Scene
              </button>
              
              <div className="text-white font-semibold">
                Scene {currentScene + 1} of {scenes.length}
              </div>
              
              <button
                onClick={nextScene}
                className="flex items-center gap-2 bg-white text-amber-900 px-6 py-3 rounded-lg font-semibold hover:bg-amber-100 transition-colors"
              >
                Next Scene
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scene Index */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h3 className="font-bold text-amber-900 mb-4">All Scenes</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {scenes.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentScene(idx)}
                className={`p-3 rounded text-sm text-left transition-colors ${
                  currentScene === idx
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                <div className="font-semibold">{idx + 1}. {s.title}</div>
                <div className="text-xs opacity-75 mt-1">{s.time}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storyboard;