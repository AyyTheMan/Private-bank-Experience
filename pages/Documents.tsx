import React from 'react';
import { FileText, Download, Filter } from 'lucide-react';
import { Card, Button } from '../components/UiKit';

const DOCUMENTS = [
    { id: 1, name: 'Account Statement - October 2024', type: 'PDF', date: 'Nov 01, 2024', size: '1.2 MB' },
    { id: 2, name: 'Account Statement - September 2024', type: 'PDF', date: 'Oct 01, 2024', size: '1.1 MB' },
    { id: 3, name: 'Q3 Investment Report', type: 'PDF', date: 'Oct 15, 2024', size: '4.5 MB' },
    { id: 4, name: 'Tax Certificate 2023', type: 'PDF', date: 'Apr 02, 2024', size: '0.8 MB' },
    { id: 5, name: 'Account Statement - August 2024', type: 'PDF', date: 'Sep 01, 2024', size: '1.1 MB' },
    { id: 6, name: 'Account Statement - July 2024', type: 'PDF', date: 'Aug 01, 2024', size: '1.2 MB' },
];

const Documents: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-stone-500 font-medium uppercase tracking-wide text-sm">Records</h2>
                    <h1 className="text-4xl font-serif text-stone-900">Documents</h1>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={<Filter size={18} />}>Filter</Button>
                    <Button icon={<Download size={18} />}>Download All</Button>
                </div>
            </div>

            <Card>
                <div className="divide-y divide-stone-100">
                    {DOCUMENTS.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors first:rounded-t-xl last:rounded-b-xl group">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-stone-100 text-stone-500 rounded-lg flex items-center justify-center group-hover:bg-stone-200 transition-colors">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-stone-900">{doc.name}</h4>
                                    <p className="text-xs text-stone-500">{doc.date} • {doc.size}</p>
                                </div>
                            </div>
                            <Button variant="ghost" className="text-stone-400 hover:text-stone-900">
                                <Download size={18} />
                            </Button>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default Documents;