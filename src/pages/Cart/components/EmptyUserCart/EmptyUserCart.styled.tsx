import styled from 'styled-components';

export const StyledInfoWrapper = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	max-width: 550px;
`;

export const StyledInfoHeader = styled.h2`
	font-size: 32px;
	font-weight: 700;
`;

export const StyledInfoText = styled.p`
	color: #777777;
	font-size: 18px;
	text-align: center;
	margin-top: 10px;
`;

export const StyledInfoImage = styled.img`
	width: 300px;
	height: 255px;
	object-fit: cover;

	margin-top: 47px;
	margin-bottom: 74px;
`;
