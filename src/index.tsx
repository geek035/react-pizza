import ReactDom from 'react-dom/client';

import { App } from '@app/App';
import { getUserCartAsync } from '@app/slices/userCartSlice';
import { store } from '@app/store';

const main = async () => {
	await store.dispatch(getUserCartAsync());

	const container = document.getElementById('root');
	const root = ReactDom.createRoot(container);
	root.render(<App />);
};

main();
