import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// ─────────────────────── NAV ───────────────────────
function NavBar() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav className="bg-slate-900 border-b border-slate-800 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 flex space-x-2">
                <button
                    onClick={() => navigate('/builder')}
                    className={cn(
                        'py-4 px-4 text-sm font-medium border-b-2 transition-colors',
                        location.pathname === '/builder' || location.pathname === '/'
                            ? 'border-blue-400 text-white'
                            : 'border-transparent text-slate-400 hover:text-white hover:border-blue-400'
                    )}
                >
                    Builder
                </button>
                <button
                    onClick={() => navigate('/admin')}
                    className={cn(
                        'py-4 px-4 text-sm font-medium border-b-2 transition-colors',
                        location.pathname === '/admin'
                            ? 'border-blue-400 text-white'
                            : 'border-transparent text-slate-400 hover:text-white hover:border-blue-400'
                    )}
                >
                    Admin
                </button>
            </div>
        </nav>
    );
}

// ─────────────────────── ADMIN ───────────────────────
function Admin() {
    const [activeTab, setActiveTab] = useState('fabrics');
    const [types, setTypes] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newName, setNewName] = useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && newName.trim() !== '') {
            setTypes([...types, newName.trim()]);
            setNewName('');
            setIsAdding(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-slate-800">Admin Panel</h1>

            {/* Tabs */}
            <div className="flex space-x-2 border-b border-slate-200 mb-6">
                <button
                    onClick={() => setActiveTab('fabrics')}
                    className={cn(
                        'pb-2 px-4 font-medium transition-colors',
                        activeTab === 'fabrics'
                            ? 'border-b-2 border-blue-500 text-blue-600'
                            : 'text-slate-500 hover:text-slate-700'
                    )}
                >
                    Fabrics
                </button>
            </div>

            {activeTab === 'fabrics' && (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-slate-700">Fabric Catalog</h2>
                        <button
                            onClick={() => setIsAdding(true)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                        >
                            Add Type
                        </button>
                    </div>

                    <div className="space-y-4">
                        {isAdding && (
                            <div className="p-4 border rounded-md border-blue-200 bg-blue-50">
                                <input
                                    type="text"
                                    placeholder="Type Name..."
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    autoFocus
                                    className="w-full p-2 border border-blue-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                />
                            </div>
                        )}

                        <div className="grid gap-3">
                            {types.map((type, idx) => (
                                <div key={idx} className="p-4 border border-slate-200 rounded-md bg-slate-50 flex items-center">
                                    <input
                                        type="text"
                                        value={type}
                                        readOnly
                                        className="bg-transparent font-medium text-slate-700 outline-none w-full"
                                    />
                                </div>
                            ))}
                            {types.length === 0 && !isAdding && (
                                <p className="text-slate-500 text-center py-6">No fabric types yet. Click "Add Type" to get started.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─────────────────────── BUILDER ───────────────────────
function Builder() {
    const [schedule, setSchedule] = useState([]);
    const [sideChannels, setSideChannels] = useState(false);
    const [sillChannel, setSillChannel] = useState(false);
    const [configuring, setConfiguring] = useState(true);

    const handleAddToSchedule = () => {
        setSchedule([...schedule, { sideChannels, sillChannel }]);
        setSideChannels(false);
        setSillChannel(false);
        setConfiguring(false);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto flex gap-8">
            {/* Configurator */}
            <div className="w-1/3 space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-xl font-semibold mb-4 text-slate-800">Configurator</h2>

                    {configuring ? (
                        <div className="space-y-3 mb-6">
                            <label className="flex items-center space-x-3 p-3 border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer transition-colors">
                                <input
                                    type="checkbox"
                                    checked={sideChannels}
                                    onChange={(e) => setSideChannels(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                />
                                <span className="font-medium text-slate-700">Side Channels</span>
                            </label>

                            <label className="flex items-center space-x-3 p-3 border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer transition-colors">
                                <input
                                    type="checkbox"
                                    checked={sillChannel}
                                    onChange={(e) => setSillChannel(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                />
                                <span className="font-medium text-slate-700">Sill Channel</span>
                            </label>
                        </div>
                    ) : (
                        <p className="text-slate-500 text-sm mb-6">Shade {schedule.length} added. <button onClick={() => setConfiguring(true)} className="text-blue-500 underline">Add another?</button></p>
                    )}

                    {configuring && (
                        <button
                            onClick={handleAddToSchedule}
                            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-md transition-colors"
                        >
                            Add to Schedule
                        </button>
                    )}
                </div>
            </div>

            {/* Schedule */}
            <div className="w-2/3">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold text-slate-800">Active Schedule</h2>
                        {schedule.length === 0 && (
                            <span className="text-sm font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                                Initial Price: $0
                            </span>
                        )}
                    </div>

                    {schedule.length === 0 ? (
                        <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                            <p className="text-slate-500 mb-2">No Items in Active Schedule</p>
                            <p className="text-sm text-slate-400">Configure options and add them to see your schedule.</p>
                        </div>
                    ) : (
                        <div className="overflow-hidden border border-slate-200 rounded-lg">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">Item</th>
                                        <th className="px-4 py-3 font-medium">Config</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {schedule.map((item, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50">
                                            <td className="px-4 py-3 font-medium text-slate-800">Shade {idx + 1}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-2 flex-wrap text-xs">
                                                    {item.sideChannels && <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded border border-blue-200">Side Ch</span>}
                                                    {item.sillChannel && <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded border border-purple-200">Sill Ch</span>}
                                                    {!item.sideChannels && !item.sillChannel && <span className="text-slate-400">Standard</span>}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}


// ─────────────────────── ROOT ───────────────────────
function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-slate-50">
                <NavBar />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Builder />} />
                        <Route path="/builder" element={<Builder />} />
                        <Route path="/admin" element={<Admin />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
