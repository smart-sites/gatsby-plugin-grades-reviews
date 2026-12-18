import * as React from 'react';
import { GradesReviews } from '../../..';

export default function Home() {
  return (
    <main>
      <h1>What our customers say</h1>
      <GradesReviews widget="3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10" />
      <p>
        Rated <GradesReviews type="pill" publishableKey="gk_pub_demo" theme="dark" showRatingWord /> on Grades.com
      </p>
    </main>
  );
}
