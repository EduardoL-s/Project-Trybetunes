import React from 'react';
import Header from '../Components/Header';

class Search extends React.Component {
  state = {
    artistSearch: '',
    isSearchArtistDisabled: true,
  };

  searchHandleChange = ({ target }) => {
    const { name, value } = target;
    this.setState({ [name]: value }, () => {
      const { artistSearch } = this.state;

      const caracterMin = 2;

      if (artistSearch.length >= caracterMin) {
        this.setState({ isSearchArtistDisabled: false });
      } else {
        this.setState({ isSearchArtistDisabled: true });
      }
    });
  };

  onButtonClick = () => {};

  render() {
    const { artistSearch, isSearchArtistDisabled } = this.state;

    return (
      <div data-testid="page-search">
        <Header />

        <label htmlFor="artistSearch">
          <input
            data-testid="search-artist-input"
            type="text"
            name="artistSearch"
            value={ artistSearch }
            onChange={ this.searchHandleChange }
          />
        </label>

        <button
          data-testid="search-artist-button"
          type="button"
          disabled={ isSearchArtistDisabled }
          onClick={ this.onButtonClick }
        >
          Pesquisar
        </button>
      </div>
    );
  }
}

export default Search;
