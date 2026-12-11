function News() {
  return (
    <section className="news" id="news">
      <div className="news-container">

        <h2>Latest Announcements</h2>

        <p className="news-intro">
          Stay updated with the latest school announcements and activities.
        </p>

        <div className="news-list">

          <div className="news-card">
            <div className="news-icon">📢</div>
            <div>
              <h3>School Announcements</h3>
              <p>
                Important notices and updates for students and parents
                will be displayed here.
              </p>
              <span>Check regularly for updates</span>
            </div>
          </div>

          <div className="news-card">
            <div className="news-icon">🏆</div>
            <div>
              <h3>Sports Activities</h3>
              <p>
                Information about upcoming sports activities and events
                will be announced here.
              </p>
              <span>Date will be updated</span>
            </div>
          </div>

          <div className="news-card">
            <div className="news-icon">🎓</div>
            <div>
              <h3>Academic Updates</h3>
              <p>
                Examination schedules, results and other academic updates
                will be shared here.
              </p>
              <span>Latest information coming soon</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default News;