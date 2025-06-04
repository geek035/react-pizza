import ReactDom from 'react-dom/client';

import { App } from '@app/App';
import { store } from '@app/store';

import { USER_ID, apiGetUserCartSlice } from '@api/userCart';

const main = async () => {
	await store.dispatch(apiGetUserCartSlice.endpoints.getUserCart.initiate(USER_ID));

	const container = document.getElementById('root');
	const root = ReactDom.createRoot(container);
	root.render(<App />);
};

main();
