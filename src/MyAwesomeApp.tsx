import type { CSSProperties } from 'react';

const firstName = 'Zabdiel';
const lastName = 'A';

const favoriteGames = ['RD2', 'Mario Kart', 'Zelda'];

const isActive = false;

const address = {
  zipCode: '52773',
  country: 'Mexico',
};

const myStyles: CSSProperties = {
  backgroundColor: 'red',
  borderRadius: 10,
  padding: 10,
  marginTop: 30,
};

export const MyAwesomeApp = () => {
  return (
    <>
      <h1> {firstName} </h1>
      <h3> {lastName} </h3>

      <p>{favoriteGames.join(', ')}</p>

      <h1>{isActive ? 'Activo' : 'Inactivo'}</h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
    </>
  );
};
