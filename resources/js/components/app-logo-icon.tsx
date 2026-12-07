import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Minimalist museum pediment and colonnade */}
            <path
                d="M16 4L4 10.5H28L16 4Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="miter"
            />
            <line x1="6" y1="13.5" x2="26" y2="13.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="8.5" y1="13.5" x2="8.5" y2="24.5" stroke="currentColor" strokeWidth="1.75" />
            <line x1="13.5" y1="13.5" x2="13.5" y2="24.5" stroke="currentColor" strokeWidth="1.75" />
            <line x1="18.5" y1="13.5" x2="18.5" y2="24.5" stroke="currentColor" strokeWidth="1.75" />
            <line x1="23.5" y1="13.5" x2="23.5" y2="24.5" stroke="currentColor" strokeWidth="1.75" />
            <line x1="4.5" y1="24.5" x2="27.5" y2="24.5" stroke="currentColor" strokeWidth="1.75" />
            <line x1="3" y1="27.5" x2="29" y2="27.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
    );
}
