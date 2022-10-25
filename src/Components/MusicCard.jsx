import React from 'react';
import PropTypes from 'prop-types';
import { addSong, getFavoriteSongs } from '../services/favoriteSongsAPI';

class MusicCard extends React.Component {
  state = { favoriteIsLoading: false, favoriteCheck: false, favorites: [] };

  componentDidMount() {
    this.getFromFavorite();
  }

  addToFavorite = async ({ target }) => {
    const { name, checked } = target;
    const { trackId, trackName, previewUrl } = this.props;

    this.setState({ [name]: checked, favoriteIsLoading: true });
    await addSong({ id: trackId, nameMusic: trackName, preview: previewUrl });
    this.setState({ favoriteIsLoading: false });
  };

  getFromFavorite = async () => {
    this.setState({ favoriteIsLoading: true });
    const favoriteResult = await getFavoriteSongs();
    this.setState({ favorites: favoriteResult, favoriteIsLoading: false });
  };

  render() {
    const { trackName, previewUrl, trackId } = this.props;
    const { favoriteIsLoading, favoriteCheck, favorites } = this.state;

    if (favoriteIsLoading) return <h2>Carregando...</h2>;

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
