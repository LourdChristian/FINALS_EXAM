import React from 'react';

export default function CollectionCard({ title, description, tags, onClick }) {
    return (
        <div
            onClick={onClick}
            className="
                cursor-pointer
                bg-white/5 backdrop-blur-md
                rounded-xl p-6
                border border-white/10
                transition-all duration-300 ease-out
                hover:border-emerald-400
                hover:scale-[1.03]
                hover:shadow-[0_0_25px_rgba(52,211,153,0.25)]
                active:scale-[0.98]
            "
        >
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-sm text-white/60 mb-3">{description}</p>
            <div className="text-sm text-emerald-400 font-mono tracking-wide space-x-2">
                {tags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                ))}
            </div>
        </div>
    );
}
