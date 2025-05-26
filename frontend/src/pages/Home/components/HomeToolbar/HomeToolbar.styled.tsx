import styled, { css } from 'styled-components';

export const StyledHomeToolbarWrapper = styled.div`
	display: flex;
	flex-direction: column;
	gap: 32px;
`;

export const StyledHomeToolbar = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	row-gap: 16px;
	flex-wrap: wrap;
`;

export const StyledHomeHeader = styled.h2`
	font-size: 32px;
	font-weight: 700;
`;
