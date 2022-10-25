import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { getUser } from '../services/userAPI';

class Profile extends React.Component {
  state = { loadingProfile: true, userInfos: {} };

  componentDidMount() {
    this.dadosUser();
  }

  dadosUser = async () => {
    const localUser = await getUser();
    this.setState({ userInfos: localUser, loadingProfile: false });
  };

  render() {
    const { loadingProfile, userInfos } = this.state;

    if (loadingProfile) return <h2>Carregando...</h2>;

    return (
      <div data-testid="page-profile">
        <Header />
        <img
          data-testid="profile-image"
          scr={ userInfos.image }
          alt={ userInfos.name }
        />
        <p>{ userInfos.name }</p>
        <p>{ userInfos.email }</p>
        <p>{ userInfos.description }</p>
        <Link to="/profile/edit">Editar perfil</Link>
      </div>
    );
  }
}

export default Profile;
