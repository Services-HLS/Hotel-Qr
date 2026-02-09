import { LucideProps } from 'lucide-react';

export function ClocheIcon(props: LucideProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M21 15v2H3v-2a9 9 0 0 1 18 0Z" />
            <path d="M12 6a3 3 0 0 0-3-3h-2" />
            <path d="M3 17h18" />
            <path d="M9 17v4h6v-4" />
            {/* Refined cloche shape */}
            <path d="M12 3v3" />
        </svg>
    );
}
