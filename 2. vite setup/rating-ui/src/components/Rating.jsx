import React from 'react';

const Rating = () => {

  const [rating, setRating] = React.useState(0);
  const [hover, setHover] = React.useState(0);

  const stars = Array.from({length: 5}, (_, i) => i + 1);
  return (
    <div style={ styles.container}>
      <h2>Rate Your Experience</h2>
      <div className="stars">
        {stars.map((star) => (
          <span key={star} style={{fontSize: '30px', cursor: 'pointer'}} 
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)} 
            className={`star ${ (hover || rating) >= star ? 'active' : '' }`}
          >
            {'\u2605'}
          </span>
        ))}
      </div>
      {rating > 0 && <p>You rated this {rating} out of 5</p>}
    </div>
  )
}

const styles ={
  container: {
    textAlign: 'center',
    font: '1px solid #ccc',
    padding: '20px',
    maxWidth: '300px',
    margin: '20px auto',
    boxShadow: '0 4px 8px rgba(146, 15, 15, 0.1)',
    fontFamily: 'Arial',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9'
  }
}

export default Rating;