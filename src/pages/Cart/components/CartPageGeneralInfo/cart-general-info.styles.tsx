import styled from 'styled-components';

export const StyledCartGeneralInfoWrapper = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
`;

export const StyledCartGeneralInfoText = styled.p`
	font-size: 22px;
`;

export const StyledCartQuantityStyled = styled.span`
	font-weight: 700;
`;

export const StyledCartPriceStyled = styled.span`
	font-weight: 700;
	color: ${({ theme }) => theme.colorsThemes.primary.default};
`;
