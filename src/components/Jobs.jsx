import { useState } from 'react';
import jobsData from '../content/jobs.json';

const Jobs = () => {
    const [activeTabId, setActiveTabId] = useState(0);

    return (
        <section id="jobs" className="max-w-4xl mx-auto px-4">

            {/* Section Header - Reduced margin from mb-12 to mb-8 for better fit */}
            <div className="flex items-center mb-8">
                <span className="text-neo-primary font-mono text-xl mr-4">02.</span>
                <h2 className="text-3xl md:text-4xl font-bold text-neo-text">Where I've Worked</h2>
                <div className="h-1 bg-neo-border flex-grow ml-6 shadow-neo-sm"></div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-8">

                {/* The Tab List (Left Side) */}
                <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b-2 md:border-b-0 md:border-l-2 border-neo-border pb-2 md:pb-0">
                    {jobsData.map((job, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveTabId(i)}
                            className={`
                px-4 py-3 md:px-6 md:py-4 text-left font-mono text-sm whitespace-nowrap transition-all duration-200
                ${activeTabId === i
                                    ? 'bg-neo-secondary text-white border-2 border-neo-border shadow-neo translate-x-[4px] -translate-y-[4px] md:translate-x-[4px] md:translate-y-0'
                                    : 'text-slate-500 dark:text-slate-400 hover:bg-neo-bg dark:hover:bg-slate-800 hover:text-neo-primary'}
              `}
                        >
                            {job.company}
                        </button>
                    ))}
                </div>

                {/* The Content (Right Side) */}
                {/* UPDATED: Increased max-height to 70vh on desktop for more vertical space */}
                <div className="flex-1 bg-white border-2 border-neo-border p-6 shadow-neo rounded-neo min-h-[300px] md:h-auto max-h-[60vh] md:max-h-[70vh] overflow-y-auto custom-scrollbar">

                    <h3 className="text-2xl font-bold mb-1 sticky top-0 bg-white pb-2 border-b border-slate-100 z-10">
                        <span className="text-orange-600">{jobsData[activeTabId].role}</span>
                        <span className="text-slate-800"> @ {jobsData[activeTabId].company}</span>
                    </h3>

                    <p className="font-mono text-sm text-slate-500 mb-6 mt-4">
                        {jobsData[activeTabId].range}
                    </p>

                    <ul className="space-y-4">
                        {jobsData[activeTabId].descriptions.map((desc, i) => (
                            <li key={i} className="flex items-start">
                                <span className="text-neo-secondary mr-3 text-lg">▹</span>
                                <p className="text-slate-800 leading-relaxed text-sm md:text-base">
                                    {desc}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default Jobs;