import React from 'react';
import {
  FlexWidget,
  TextWidget,
} from 'react-native-android-widget';

interface RatingWidgetProps {
  rating?: number;
}

export function RatingWidget({ rating = 0 }: RatingWidgetProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <FlexWidget
      style={{
        flexDirection: 'column',
        backgroundColor: '#18181c',
        borderRadius: 16,
        padding: 16,
        width: 'match_parent',
        height: 'match_parent',
      }}
    >
      <TextWidget
        text="VALORACIÓN"
        style={{
          color: '#f5c842',
          fontSize: 10,
          fontWeight: 'bold',
        }}
      />
      <TextWidget
        text="¿Cómo fue tu experiencia?"
        style={{
          color: '#f0ede8',
          fontSize: 14,
          fontWeight: 'bold',
          marginTop: 4,
        }}
      />

      {/* Fila de estrellas - SIN gap, usando marginRight */}
      <FlexWidget
        style={{
          flexDirection: 'row',
          marginTop: 12,
        }}
      >
        {stars.map((star) => (
          <TextWidget
            key={star}
            text="★"
            clickAction="RATE_STAR"
            clickActionData={{ rating: star }}
            style={{
              fontSize: 32,
              color: star <= rating ? '#f5c842' : '#2a2a32',
              marginRight: star < 5 ? 6 : 0,  // ← Espaciado entre estrellas
            }}
          />
        ))}
      </FlexWidget>

      {/* Label con rating actual */}
      {rating > 0 && (
        <FlexWidget
          style={{
            marginTop: 8,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TextWidget
            text={`${rating} ★`}
            style={{
              color: '#f5c842',
              fontSize: 18,
              fontWeight: 'bold',
            }}
          />
          <TextWidget
            text={` — ${['', 'Terrible', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'][rating]}`}
            style={{
              color: '#7a7a88',
              fontSize: 12,
              fontStyle: 'italic',
              marginLeft: 8,
            }}
          />
        </FlexWidget>
      )}
    </FlexWidget>
  );
}