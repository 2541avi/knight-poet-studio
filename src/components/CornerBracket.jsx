import { iconStyle, colors } from '../utils/theme';

const positions = {
  'top-right': {
    top: '48px',
    right: '48px',
    borderTop: `1px solid ${colors.border}`,
    borderRight: `1px solid ${colors.border}`,
  },
  'bottom-left': {
    bottom: '48px',
    left: '48px',
    borderBottom: `1px solid ${colors.border}`,
    borderLeft: `1px solid ${colors.border}`,
  },
};

const CornerBracket = ({ position, icon: Icon }) => (
  <div style={{ position: 'absolute', padding: '12px', ...positions[position] }}>
    <Icon style={iconStyle} />
  </div>
);

export default CornerBracket;
