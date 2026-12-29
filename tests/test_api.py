# CODE MAP / COMMENTING GUIDE
# File purpose: Testit Remote Job Fit -sovelluksen HTTP-rajapinnalle ja sen vastauksille.
# Structure: test setup and helper functions first, followed by individual test cases.
# Jokainen testifunktio on oma tarkistuskokonaisuutensa.

from fastapi.testclient import TestClient

from remotefit import api
from remotefit.api import app


# TEST SECTION START: test_health_endpoint.
def test_health_endpoint():
    client = TestClient(app)
    response = client.get("/api/health", headers={"Host": "127.0.0.1"})
    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "remote-job-fit",
    }


# TEST SECTION START: test_scan_rejects_untrusted_browser_origin.
# FUNCTION SECTION END: test_health_endpoint. The next section starts at the next function or class.
def test_scan_rejects_untrusted_browser_origin():
    # The request must be rejected before loading settings or contacting feeds.
    client = TestClient(app)
    response = client.post(
        "/api/scan",
        headers={"Origin": "https://untrusted.example", "Host": "127.0.0.1"},
    )
    assert response.status_code == 403
    assert response.json()["detail"] == "Origin is not allowed."


# TEST SECTION START: test_api_rejects_non_local_host_header.
# FUNCTION SECTION END: test_scan_rejects_untrusted_browser_origin. The next section starts at the next function or class.
def test_api_rejects_non_local_host_header():
    client = TestClient(app)
    response = client.get(
        "/api/health",
        headers={"Host": "attacker.example"},
    )
    assert response.status_code == 400
    assert response.json()["detail"] == "This API is for local development only."

# FUNCTION SECTION END: test_api_rejects_non_local_host_header. The next section starts at the next function or class.


# TEST SECTION START: test_jobs_endpoint_decodes_json_and_hides_full_descriptions.
def test_jobs_endpoint_decodes_json_and_hides_full_descriptions(monkeypatch):
    class Connection:
        closed = False

        def close(self):
            self.closed = True

    connection = Connection()
    monkeypatch.setattr(api, "load_settings", lambda: {"database_path": ":memory:"})
    monkeypatch.setattr(api, "connect", lambda _path: connection)
    monkeypatch.setattr(api, "list_jobs", lambda _connection, limit: [{
        "id": 7,
        "title": "Junior developer",
        "description": "A long source description that should stay out of list responses.",
        "tags_json": '["Python", "TypeScript"]',
        "analysis_json": '{"score": 8, "matched_skills": ["Python"]}',
    }])

    response = TestClient(api.app).get(
        "/api/jobs?limit=25",
        headers={"Host": "127.0.0.1"},
    )

    assert response.status_code == 200
    assert response.json() == {
        "jobs": [{
            "id": 7,
            "title": "Junior developer",
            "tags": ["Python", "TypeScript"],
            "analysis": {"score": 8, "matched_skills": ["Python"]},
        }],
        "count": 1,
    }
    assert connection.closed is True


# TEST SECTION START: test_jobs_endpoint_rejects_out_of_range_limit.
def test_jobs_endpoint_rejects_out_of_range_limit():
    client = TestClient(api.app)
    response = client.get(
        "/api/jobs?limit=0",
        headers={"Host": "127.0.0.1"},
    )
    assert response.status_code == 422
