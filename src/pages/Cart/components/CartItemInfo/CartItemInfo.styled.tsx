import styled from 'styled-components';

export const StyledCartItemInfoWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 15px;
	width: 100%;
	max-width: 375px;
`;

export const StyledCartItemInfoText = styled.div`
	display: flex;
	flex-direction: column;
	gap: 3px;
`;

export const StyledCartItemInfoImage = styled.img`
	width: 80px;
	height: 80px;
	object-fit: cover;
`;
export const StyledCartItemInfoTitle = styled.p`
	font-size: 22px;
	font-weight: 700;
`;

export const StyledCartItemInfoDescription = styled.p`
	font-size: 18px;
	color: #8d8d8d;
`;
