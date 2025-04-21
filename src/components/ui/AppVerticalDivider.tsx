import styled from 'styled-components';

type AppVerticalDiderProps = React.HTMLProps<HTMLHRElement> & {
	$height?: string;
};

const Divider = styled.hr<AppVerticalDiderProps>`
	background-color: rgba(255, 255, 255, 0.25);
	height: ${({ $height }) => $height || '100%'};
	width: 1px;
`;

const AppVerticalDider = ({ $height, ...defaultProps }: AppVerticalDiderProps) => {
	return <Divider $height={$height} {...defaultProps} />;
};

export default AppVerticalDider;
