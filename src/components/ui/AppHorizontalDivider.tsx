import AppVerticalDider from './AppVerticalDivider';
import styled from 'styled-components';

type AppHorizontalDiderProps = React.HTMLProps<HTMLHRElement> & {
	$width?: string;
};

const Divider = styled(AppVerticalDider)<AppHorizontalDiderProps>`
	width: ${({ $width }) => $width || 'auto'};
	height: 1px;
`;

const AppHorizontalDider = ({ $width, ...defaultProps }: AppHorizontalDiderProps) => {
	return <Divider $width={$width} {...defaultProps} />;
};

export default AppHorizontalDider;
