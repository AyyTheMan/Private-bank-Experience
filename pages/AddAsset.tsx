import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Plus, Tag, DollarSign, Image as ImageIcon } from 'lucide-react';
import { Card, Button, Input } from '../components/UiKit';

const AddAsset: React.FC = () => {
    const navigate = useNavigate();
    const [dragging, setDragging] = useState(false);

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-stone-500 font-medium uppercase tracking-wide text-sm">Collection Management</h2>
                <h1 className="text-4xl font-serif text-stone-900">Catalog New Asset</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Image Upload Area */}
                <div className="md:col-span-1">
                    <div 
                        className={`h-full min-h-[400px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center p-8 transition-colors ${dragging ? 'border-stone-900 bg-stone-100' : 'border-stone-300 bg-stone-50 hover:bg-stone-100'}`}
                        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={(e) => { e.preventDefault(); setDragging(false); }}
                    >
                        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-stone-400">
                            <Upload size={24} />
                        </div>
                        <h3 className="font-medium text-stone-900 mb-2">Upload Asset Imagery</h3>
                        <p className="text-sm text-stone-500 mb-6 max-w-[200px]">Drag and drop your high-resolution artwork or certificate here.</p>
                        <Button variant="outline" className="text-xs">Browse Files</Button>
                    </div>
                </div>

                {/* Details Form */}
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <h3 className="font-serif text-lg text-stone-900 mb-6 flex items-center gap-2">
                            <Tag size={18} /> Asset Details
                        </h3>
                        <div className="space-y-4">
                            <Input label="Title of Work" placeholder="e.g. The Persistence of Memory" />
                            
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider ml-1">Asset Category</label>
                                <select className="w-full bg-stone-100/50 border-b-2 border-stone-200 px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 focus:bg-white transition-colors duration-300 rounded-t-md appearance-none">
                                    <option>Physical Artwork</option>
                                    <option>Digital Asset (NFT)</option>
                                    <option>Investment Instrument</option>
                                    <option>Precious Material</option>
                                </select>
                            </div>

                            <Input label="Date of Creation/Acquisition" type="date" />
                        </div>
                    </Card>

                    <Card>
                        <h3 className="font-serif text-lg text-stone-900 mb-6 flex items-center gap-2">
                            <DollarSign size={18} /> Valuation
                        </h3>
                         <div className="space-y-4">
                            <Input label="Estimated Market Value (€)" placeholder="0.00" type="number" />
                            <Input label="Insurance Policy Number" placeholder="Optional" />
                        </div>
                    </Card>

                    <div className="flex gap-4 pt-4">
                        <Button variant="ghost" className="flex-1" onClick={() => navigate('/portfolio')}>Cancel</Button>
                        <Button className="flex-1" onClick={() => navigate('/portfolio')}>Add to Collection</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddAsset;