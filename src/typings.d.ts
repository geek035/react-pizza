declare module '*.png' {
	const value: string;
	export default value;
}
declare module '*.jpg' {
	const value: string;
	export default value;
}
declare module '*.jpeg' {
	const value: string;
	export default value;
}
declare module '*.gif' {
	const value: string;
	export default value;
}
declare module '*.webp' {
	const value: string;
	export default value;
}

declare module '*.module.css' {
	const classes: { [key: string]: string };
	export default classes;
}
declare module '*.module.scss' {
	const classes: { [key: string]: string };
	export default classes;
}
declare module '*.module.sass' {
	const classes: { [key: string]: string };
	export default classes;
}

declare module '*.css';
declare module '*.scss';
declare module '*.sass';

declare module '*.svg' {
	import * as React from 'react';
	export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
	const src: string;
	export default src;
}
