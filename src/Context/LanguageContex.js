import React, { createContext, Component } from 'react';
import i18next from 'i18next';

const LanguageContext = createContext();

class LanguageProvider extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedLanguage: localStorage.getItem('selectedLanguage') || 'en',
    };
  }

  componentDidMount() {
    i18next.changeLanguage(this.state.selectedLanguage);
    localStorage.setItem('selectedLanguage', this.state.selectedLanguage);
  }

  handleLanguageChange = (language) => {
    this.setState({ selectedLanguage: language }, () => {
      i18next.changeLanguage(this.state.selectedLanguage);
      localStorage.setItem('selectedLanguage', this.state.selectedLanguage);
    });
  };

  render() {
    return (
      <LanguageContext.Provider
        value={{
          selectedLanguage: this.state.selectedLanguage,
          handleLanguageChange: this.handleLanguageChange,
        }}
      >
        {this.props.children}
      </LanguageContext.Provider>
    );
  }
}

const useLanguage = () => {
  return React.useContext(LanguageContext);
};

export { LanguageProvider, useLanguage };
