import React from 'react';
import Header from '../Components/Header';
import AlbumCard from '../Components/AlbumCard';
import searchAlbumAPI from '../services/searchAlbumsAPI';

class Search extends React.Component {
  state = {
    artistSearch: '',
    artistSearchMessage: '',
    albumResult: [],
    isSearchArtistDisabled: true,
    searchArtistLoading: false,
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

  onButtonClick = async () => {
    const { artistSearch } = this.state;
    const pesquisa = artistSearch;
    this.setState({ artistSearch: '', searchArtistLoading: true });

    const resultadoPesquisa = await searchAlbumAPI(pesquisa);
    const mensagem = `Resultado de álbuns de: ${pesquisa}`;

    this.setState({
      artistSearchMessage: mensagem,
      searchArtistLoading: false,
      albumResult: resultadoPesquisa });
  };

  render() {
    const {
      artistSearch,
      albumResult,
      isSearchArtistDisabled,
      searchArtistLoading,
      artistSearchMessage,
    } = this.state;

    if (searchArtistLoading) return <h2>Carregando...</h2>;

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

        { albumResult.length !== 0 ? <h3>{artistSearchMessage}</h3>
          : <h3>Nenhum álbum foi encontrado</h3>}

        { albumResult.map((item) => (
          <div key={ item.collectionId }>
            <AlbumCard
              collectionId={ item.collectionId }
              artworkUrl100={ item.artworkUrl100 }
              collectionName={ item.collectionName }
              artistName={ item.artistName }
            />
          </div>
        )) }
      </div>
    );
  }
}

export default Search;
