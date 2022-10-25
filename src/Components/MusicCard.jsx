import React from 'react';
import PropTypes from 'prop-types';
import { addSong, getFavoriteSongs, removeSong } from '../services/favoriteSongsAPI';

class MusicCard extends React.Component {
  state = { favoriteIsLoading: false, favoriteCheck: false, favorites: [] };

  componentDidMount() {
    this.getFromFavorite();
  }

  addToFavorite = ({ target }) => {
    const { name, checked } = target;
    this.setState({ [name]: checked }, async () => {
      const { trackId, trackName, previewUrl } = this.props;
      const { favoriteCheck } = this.state;
      const music = { trackId, trackName, previewUrl };
      if (favoriteCheck) {
        this.setState({ favoriteIsLoading: true });
        await addSong(music);
        this.setState({ favoriteIsLoading: false });
      } else {
        this.setState({ favoriteIsLoading: true });
        await removeSong(music);
        this.setState({ favoriteCheck: false, favoriteIsLoading: false });
      }
      this.getFromFavorite();
    });
  };

  exibeFavorites = () => {
    const { trackId } = this.props;
    const { favorites } = this.state;
    this.setState({ favoriteCheck: favorites.some((musica) => (
      musica.trackId === trackId)) });
    this.setState({ favoriteIsLoading: false });
  };

  getFromFavorite = async () => {
    this.setState({ favoriteIsLoading: true });
    const favoriteResult = await getFavoriteSongs();
    this.setState({ favorites: favoriteResult }, () => this.exibeFavorites());
  };

  render() {
    const { trackName, previewUrl, trackId } = this.props;
    const { favoriteIsLoading, favoriteCheck, favorites } = this.state;

    if (favoriteIsLoading) return <h2>Carregando...</h2>;
    // if (favorites.some((musica) => (
    //  musica.trackId === trackId))) this.setState({ favoriteCheck: true });

    return (
      <div>
        <p>{ trackName }</p>

        <audio data-testid="audio-component" src={ previewUrl } controls>
          <track kind="captions" />
          O seu navegador não suporta o elemento
          {' '}
          <code>audio</code>
          .
        </audio>

        <label htmlFor="favoriteCheck">
          Favorita
          <input
            name="favoriteCheck"
            data-testid={ `checkbox-music-${trackId}` }
            type="checkbox"
            checked={ favoriteCheck }
            onChange={ this.addToFavorite }
          />
        </label>

        { favorites.lenght > 0 && <p>okay</p> }

      </div>
    );
  }
}

MusicCard.propTypes = {
  trackName: PropTypes.string,
  previewUrl: PropTypes.string,
  trackId: PropTypes.string,
}.isRequired;

export default MusicCard;
