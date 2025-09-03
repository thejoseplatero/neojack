"use client";

import React from 'react';
import { clsx } from 'clsx';

interface EngineSelectorProps {
  selectedEngines: string[];
  onEngineSelect: (engines: string[]) => void;
}

const availableEngines = [
  { id: 'chat', name: 'Chat', description: 'Basic chat functionality' },
  { id: 'analysis', name: 'Analysis', description: 'Content analysis' },
];

export function EngineSelector({ selectedEngines, onEngineSelect }: EngineSelectorProps) {
  const toggleEngine = (engineId: string) => {
    if (selectedEngines.includes(engineId)) {
      onEngineSelect(selectedEngines.filter(id => id !== engineId));
    } else {
      onEngineSelect([...selectedEngines, engineId]);
    }
  };

  return (
    <div className="space-y-2">
      {availableEngines.map((engine) => (
        <label
          key={engine.id}
          className={clsx(
            'flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors',
            selectedEngines.includes(engine.id)
              ? 'bg-background/30 border-green-400/30'
              : 'bg-background/10 border-white/10 hover:bg-background/20'
          )}
        >
          <input
            type="checkbox"
            checked={selectedEngines.includes(engine.id)}
            onChange={() => toggleEngine(engine.id)}
            className="sr-only"
          />
          <div className={clsx(
            'w-4 h-4 rounded border-2 flex items-center justify-center',
            selectedEngines.includes(engine.id)
              ? 'bg-green-400 border-green-400'
              : 'border-white/20'
          )}>
            {selectedEngines.includes(engine.id) && (
              <div className="w-2 h-2 bg-white rounded-sm" />
            )}
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-text-primary">
              {engine.name}
            </div>
            <div className="text-xs text-text-secondary">
              {engine.description}
            </div>
          </div>
        </label>
      ))}
    </div>
  );
}
