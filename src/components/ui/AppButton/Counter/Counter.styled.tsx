import { AppButtonProps } from '../AppButton';
import styled from 'styled-components';

import { counterVariants } from '@components/ui/constants';

const StyledCounter = styled.div<AppButtonProps>`
	height: 22px;
	min-width: 22px;

	display: flex;
	align-items: center;
	justify-content: center;

	border-radius: ${({ $counter }) => ($counter >= 100 ? '15px' : '50%')};
	padding: 3px;

	${({ $variant }) => ($variant && counterVariants[$variant]) || counterVariants['primary']}
`;

export default StyledCounter;
