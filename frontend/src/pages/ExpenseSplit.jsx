import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Users, Plus, Trash2, IndianRupee, Save, RefreshCw, Zap, Droplets, Wifi, Briefcase, Coffee, Receipt } from 'lucide-react';
import Navbar from '../components/Navbar';

const ExpenseSplit = () => {
  const [expenses, setExpenses] = useState({
    rent: '',
    deposit: '',
    electricity: '',
    water: '',
    wifi: '',
    maid: '',
    food: '',
    other: ''
  });
  
  const [roommatesCount, setRoommatesCount] = useState(2);
  const [customItems, setCustomItems] = useState([]);
  const [newCustomItem, setNewCustomItem] = useState({ name: '', amount: '' });
  const [savedCalculations, setSavedCalculations] = useState([]);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('expenseSplits');
    if (saved) {
      setSavedCalculations(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (value === '' || /^\d+$/.test(value)) {
      setExpenses(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAddCustomItem = () => {
    if (newCustomItem.name && newCustomItem.amount) {
      setCustomItems(prev => [...prev, { ...newCustomItem, id: Date.now().toString() }]);
      setNewCustomItem({ name: '', amount: '' });
    }
  };

  const removeCustomItem = (id) => {
    setCustomItems(prev => prev.filter(item => item.id !== id));
  };

  const calculateTotals = () => {
    const sumValues = (obj) => Object.values(obj).reduce((acc, val) => acc + (parseInt(val) || 0), 0);
    
    const rent = parseInt(expenses.rent) || 0;
    const deposit = parseInt(expenses.deposit) || 0;
    
    const baseMonthly = sumValues(expenses) - deposit;
    const customTotal = customItems.reduce((acc, item) => acc + (parseInt(item.amount) || 0), 0);
    
    const totalMonthly = baseMonthly + customTotal;
    
    const count = roommatesCount > 0 ? roommatesCount : 1;
    
    return {
      totalMonthly,
      perPersonMonthly: totalMonthly / count,
      totalDeposit: deposit,
      depositPerPerson: deposit / count,
      totalMoveInPerPerson: (totalMonthly / count) + (deposit / count)
    };
  };

  const totals = calculateTotals();

  const handleSave = () => {
    const calc = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      roommates: roommatesCount,
      total: totals.totalMonthly,
      perPerson: totals.perPersonMonthly,
      expenses: { ...expenses },
      customItems: [...customItems]
    };
    
    const updated = [calc, ...savedCalculations].slice(0, 5); // Keep last 5
    setSavedCalculations(updated);
    localStorage.setItem('expenseSplits', JSON.stringify(updated));
  };

  const handleReset = () => {
    setExpenses({
      rent: '', deposit: '', electricity: '', water: '', wifi: '', maid: '', food: '', other: ''
    });
    setCustomItems([]);
    setRoommatesCount(2);
  };

  const handleDeleteSaved = (id) => {
    const updated = savedCalculations.filter(calc => calc.id !== id);
    setSavedCalculations(updated);
    localStorage.setItem('expenseSplits', JSON.stringify(updated));
  };

  const loadSaved = (calc) => {
    setExpenses(calc.expenses);
    setCustomItems(calc.customItems || []);
    setRoommatesCount(calc.roommates);
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 font-sans text-slate-300 relative overflow-x-hidden">
      {/* Ambient Premium Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
      </div>

      <Navbar />

      <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 mb-6 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
            <Calculator className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Roommate Expense Splitter</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Fairly calculate and split monthly rent, deposit, and utility bills among your flatmates instantly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column - Inputs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Main Settings Card */}
            <div className="glass-card p-6 md:p-8 rounded-3xl border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[50px] rounded-full pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <Users className="w-5 h-5 mr-3 text-amber-500" /> Roommate Count
                </h2>
                <div className="flex items-center bg-slate-900 rounded-xl p-1 border border-slate-700">
                  <button 
                    onClick={() => setRoommatesCount(Math.max(1, roommatesCount - 1))}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                  >-</button>
                  <span className="w-12 text-center text-xl font-bold text-white">{roommatesCount}</span>
                  <button 
                    onClick={() => setRoommatesCount(Math.min(10, roommatesCount + 1))}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                  >+</button>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-8"></div>

              <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                <Receipt className="w-5 h-5 mr-3 text-amber-500" /> Monthly Expenses
              </h2>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { id: 'rent', label: 'Monthly Rent', icon: IndianRupee },
                  { id: 'deposit', label: 'Security Deposit (One-time)', icon: IndianRupee },
                  { id: 'electricity', label: 'Electricity Bill', icon: Zap },
                  { id: 'water', label: 'Water Bill', icon: Droplets },
                  { id: 'wifi', label: 'Internet / WiFi', icon: Wifi },
                  { id: 'maid', label: 'Maid / Cleaning', icon: Briefcase },
                  { id: 'food', label: 'Food / Mess', icon: Coffee },
                  { id: 'other', label: 'Other Shared Expenses', icon: Calculator }
                ].map((field) => (
                  <div key={field.id} className="relative group">
                    <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide ml-1">{field.label}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <field.icon className="h-4 w-4 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                      </div>
                      <input
                        type="text"
                        name={field.id}
                        value={expenses[field.id]}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full bg-slate-900/80 border border-slate-700 text-white text-lg rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all shadow-inner"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Custom Items */}
              <div className="mt-8">
                <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wide">Custom Expenses</h3>
                
                <AnimatePresence>
                  {customItems.map(item => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 mb-3"
                    >
                      <div className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-300">
                        {item.name}
                      </div>
                      <div className="w-1/3 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white font-semibold flex items-center">
                        <IndianRupee className="w-4 h-4 mr-1 text-slate-500" /> {item.amount}
                      </div>
                      <button 
                        onClick={() => removeCustomItem(item.id)}
                        className="p-3 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors border border-rose-500/20"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <div className="flex items-center gap-3 mt-3">
                  <input
                    type="text"
                    placeholder="Expense Name (e.g., Gas Cylinder)"
                    value={newCustomItem.name}
                    onChange={(e) => setNewCustomItem({...newCustomItem, name: e.target.value})}
                    className="flex-1 bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500/50"
                  />
                  <div className="relative w-1/3">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <IndianRupee className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      placeholder="Amount"
                      value={newCustomItem.amount}
                      onChange={(e) => {
                        if (e.target.value === '' || /^\d+$/.test(e.target.value)) {
                          setNewCustomItem({...newCustomItem, amount: e.target.value});
                        }
                      }}
                      className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 rounded-xl pl-9 pr-3 py-3 focus:outline-none focus:border-amber-500/50"
                    />
                  </div>
                  <button 
                    onClick={handleAddCustomItem}
                    disabled={!newCustomItem.name || !newCustomItem.amount}
                    className="p-3 rounded-xl bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 transition-colors border border-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="mt-8 flex gap-4">
                <button 
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl border border-slate-700 bg-slate-800 text-slate-300 font-medium hover:bg-slate-700 transition-colors flex items-center justify-center flex-1"
                >
                  <RefreshCw className="w-4 h-4 mr-2" /> Reset All
                </button>
                <button 
                  onClick={handleSave}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center flex-1"
                >
                  <Save className="w-4 h-4 mr-2" /> Save Calc
                </button>
              </div>

            </div>
          </motion.div>

          {/* Right Column - Results */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Primary Result Card */}
            <div className="glass-card rounded-3xl p-[2px] bg-gradient-to-b from-amber-500 via-orange-600 to-slate-900 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
              
              <div className="bg-slate-900/95 backdrop-blur-2xl p-8 rounded-[22px] relative z-10 h-full">
                <h3 className="text-center text-sm font-bold text-amber-500 uppercase tracking-widest mb-2">Your Share (Monthly)</h3>
                <div className="flex justify-center items-end gap-1 mb-8">
                  <IndianRupee className="w-8 h-8 text-white mb-2" />
                  <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 tracking-tighter">
                    {Math.round(totals.perPersonMonthly).toLocaleString('en-IN')}
                  </span>
                  <span className="text-slate-500 font-medium mb-2 ml-1">/ person</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-800/50 rounded-2xl p-4 flex justify-between items-center border border-slate-700/50">
                    <span className="text-slate-400 font-medium">Total Monthly Expense</span>
                    <span className="text-white font-bold text-lg flex items-center"><IndianRupee className="w-4 h-4 mr-1 text-slate-500"/> {totals.totalMonthly.toLocaleString('en-IN')}</span>
                  </div>
                  
                  {totals.totalDeposit > 0 && (
                    <>
                      <div className="bg-slate-800/50 rounded-2xl p-4 flex justify-between items-center border border-slate-700/50">
                        <span className="text-slate-400 font-medium flex items-center">Deposit Share</span>
                        <span className="text-white font-bold text-lg flex items-center"><IndianRupee className="w-4 h-4 mr-1 text-slate-500"/> {Math.round(totals.depositPerPerson).toLocaleString('en-IN')}</span>
                      </div>
                      
                      <div className="bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-2xl p-4 flex justify-between items-center border border-amber-500/20">
                        <span className="text-amber-400 font-bold">Total Move-in Cost (Per Person)</span>
                        <span className="text-white font-black text-xl flex items-center"><IndianRupee className="w-5 h-5 mr-1 text-amber-500"/> {Math.round(totals.totalMoveInPerPerson).toLocaleString('en-IN')}</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Split Visualizer Bar */}
                {totals.totalMonthly > 0 && (
                  <div className="mt-8">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3 text-center">Cost Breakdown</h4>
                    <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
                      {(parseInt(expenses.rent) || 0) > 0 && (
                        <div style={{ width: `${(parseInt(expenses.rent) / totals.totalMonthly) * 100}%` }} className="h-full bg-indigo-500 hover:opacity-80 transition-opacity" title="Rent"></div>
                      )}
                      {(parseInt(expenses.electricity) || 0) > 0 && (
                        <div style={{ width: `${(parseInt(expenses.electricity) / totals.totalMonthly) * 100}%` }} className="h-full bg-amber-400 hover:opacity-80 transition-opacity" title="Electricity"></div>
                      )}
                      {(parseInt(expenses.food) || 0) > 0 && (
                        <div style={{ width: `${(parseInt(expenses.food) / totals.totalMonthly) * 100}%` }} className="h-full bg-emerald-500 hover:opacity-80 transition-opacity" title="Food"></div>
                      )}
                      {(totals.totalMonthly - (parseInt(expenses.rent) || 0) - (parseInt(expenses.electricity) || 0) - (parseInt(expenses.food) || 0)) > 0 && (
                        <div style={{ width: `${((totals.totalMonthly - (parseInt(expenses.rent) || 0) - (parseInt(expenses.electricity) || 0) - (parseInt(expenses.food) || 0)) / totals.totalMonthly) * 100}%` }} className="h-full bg-pink-500 hover:opacity-80 transition-opacity" title="Others"></div>
                      )}
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 mt-3 text-[10px] font-medium text-slate-400">
                      <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-indigo-500 mr-1.5"></div> Rent</span>
                      <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-amber-400 mr-1.5"></div> Power</span>
                      <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></div> Food</span>
                      <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-pink-500 mr-1.5"></div> Others</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Saved Calculations */}
            {savedCalculations.length > 0 && (
              <div className="glass-card p-6 rounded-3xl border border-slate-700/50 bg-slate-800/30 backdrop-blur-md">
                <h3 className="text-lg font-bold text-white mb-4">Saved Calculations</h3>
                <div className="space-y-3">
                  {savedCalculations.map((calc) => (
                    <div key={calc.id} className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 flex items-center justify-between group hover:bg-slate-800/80 transition-colors cursor-pointer" onClick={() => loadSaved(calc)}>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-slate-200">₹{Math.round(calc.perPerson).toLocaleString('en-IN')}/person</span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-400 border border-slate-700">{calc.roommates} Roommates</span>
                        </div>
                        <p className="text-[11px] text-slate-500">{calc.date} • Total: ₹{calc.total.toLocaleString('en-IN')}</p>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDeleteSaved(calc.id); }}
                        className="p-2 rounded-lg text-slate-500 hover:bg-rose-500/10 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseSplit;
