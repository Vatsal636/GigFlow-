import React, { useState } from 'react';
import { Trash2, User, Clock } from 'lucide-react';
import { useLeadNotes, useCreateLeadNote, useDeleteLeadNote } from '../../hooks/useLeadDetails';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface NoteListProps {
  leadId: string;
}

const NoteList: React.FC<NoteListProps> = ({ leadId }) => {
  const { user } = useAuth();
  const { data: response, isLoading } = useLeadNotes(leadId);
  const createMutation = useCreateLeadNote(leadId);
  const deleteMutation = useDeleteLeadNote(leadId);
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    createMutation.mutate(content, {
      onSuccess: () => setContent(''),
    });
  };

  if (isLoading) {
    return <div className="animate-pulse space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-24 bg-slate-100 rounded-xl" />
      ))}
    </div>;
  }

  const notes = response?.data || [];

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          className="w-full rounded-xl border border-slate-200 p-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all resize-none"
          placeholder="Add a note to this lead..."
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex justify-end">
          <Button type="submit" size="sm" isLoading={createMutation.isPending} disabled={!content.trim()}>
            Post Note
          </Button>
        </div>
      </form>

      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400 text-sm">No notes yet. Start the conversation!</p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note._id} className="group relative bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{note.userId.name}</p>
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">{note.userId.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Clock className="h-3 w-3" />
                  <span className="text-xs">{new Date(note.createdAt).toLocaleString()}</span>
                  {(user?.role === UserRole.ADMIN || user?.id === note.userId._id) && (
                    <button
                      onClick={() => { if (window.confirm('Delete this note?')) deleteMutation.mutate(note._id); }}
                      className="p-1 hover:bg-red-50 hover:text-red-600 rounded transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap mt-2">{note.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteList;
