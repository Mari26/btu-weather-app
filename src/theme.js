import { createTheme } from '@mui/material/styles';

const colors = {
  darkBlue: '#100E1D',  // მთავარი ფონი
  cardBlue: '#1E213A',  // ბარათების ფონი
  mainText: '#E7E7EB',  // მთავარი ტექსტი
  lightText: '#A09FB1', // მეორადი ტექსტი
  accentBlue: '#3C47E9', // ღილაკების ფერი
};

const theme = createTheme({
  palette: {
    mode: 'dark', 
    
    background: {
      default: colors.darkBlue, 
      paper: colors.cardBlue,   
    },
    text: {
      primary: colors.mainText,
      secondary: colors.lightText,
    },
    primary: {
      main: colors.accentBlue, 
    },
  },
  
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
         
          boxShadow: 'none',
          borderRadius: '16px', 
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: colors.cardBlue,
          borderRadius: '12px',
        }
      }
    }
  }
});

export default theme;
