import styled from 'styled-components';

import screenBreackpoints from '@utils/styles/screnn-sizes';

export const StyledCartWrapper = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;

	padding: 8px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		padding: 16px;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		padding: 40px 67px 131px 67px;
	}
`;
