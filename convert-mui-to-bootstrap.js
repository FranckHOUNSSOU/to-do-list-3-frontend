// Script de conversion automatique de Material-UI vers React Bootstrap
const fs = require('fs');
const path = require('path');

// Mappings de conversion
const componentMappings = {
  // Imports
  '@mui/material': 'react-bootstrap',
  '@mui/icons-material': 'react-icons/fi',
  
  // Composants
  'Box': 'div',
  'Typography': 'h1|h2|h3|h4|h5|h6|p',
  'Grid': 'Row|Col',
  'Button': 'Button',
  'TextField': 'Form.Control',
  'Avatar': 'img',
  'List': 'ListGroup',
  'ListItem': 'ListGroup.Item',
  'Card': 'Card',
  'IconButton': 'Button',
  'Tooltip': 'OverlayTrigger + Tooltip',
  'Tabs': 'Nav',
  'Tab': 'Nav.Item + Nav.Link',
  'Drawer': 'Offcanvas',
  'Accordion': 'Accordion',
  'Divider': 'hr'
};

// Icônes Material-UI vers Feather Icons
const iconMappings = {
  'AddTwoToneIcon': 'FiPlus',
  'DeleteTwoToneIcon': 'FiTrash2',
  'EditTwoToneIcon': 'FiEdit',
  'SearchTwoToneIcon': 'FiSearch',
  'SettingsTwoToneIcon': 'FiSettings',
  'InfoTwoToneIcon': 'FiInfo',
  'CallTwoToneIcon': 'FiPhone',
  'VideoCameraFrontTwoToneIcon': 'FiVideo',
  'CheckTwoToneIcon': 'FiCheck',
  'AlarmTwoToneIcon': 'FiClock',
  'ExpandMoreIcon': 'FiChevronDown',
  'ColorLensTwoToneIcon': 'FiPalette',
  'NotificationsOffTwoToneIcon': 'FiBellOff',
  'EmojiEmotionsTwoToneIcon': 'FiSmile',
  'CancelTwoToneIcon': 'FiX',
  'BlockTwoToneIcon': 'FiSlash',
  'WarningTwoToneIcon': 'FiAlertTriangle',
  'DescriptionTwoToneIcon': 'FiFile'
};

console.log('Mappings de conversion Material-UI vers React Bootstrap:');
console.log('Composants:', componentMappings);
console.log('Icônes:', iconMappings);
console.log('\nUtilisez ces mappings pour convertir manuellement les composants restants.');
