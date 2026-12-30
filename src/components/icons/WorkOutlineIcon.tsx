import { createSvgIcon } from '@mui/material/utils'

// Material UI v9 dropped the "WorkOutline" icon; this is its original path from v7, so the design stays the same
const WorkOutlineIcon = createSvgIcon(
  <path fillRule='evenodd' d='M14 6V4h-4v2zM4 8v11h16V8zm16-2c1.11 0 2 .89 2 2v11c0 1.11-.89 2-2 2H4c-1.11 0-2-.89-2-2l.01-11c0-1.11.88-2 1.99-2h4V4c0-1.11.89-2 2-2h4c1.11 0 2 .89 2 2v2z'/>,
  'WorkOutline',
)

export default WorkOutlineIcon
