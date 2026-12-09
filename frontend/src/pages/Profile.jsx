import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Profile.css";

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "?";

const Profile = () => {
  const location = useLocation();
  const initialUser = location.state?.user ?? null;
  const [user, setUser] = useState(initialUser);
  const [isLoading, setIsLoading] = useState(!initialUser);
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ name: "", email: "", phone: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [updateMessage, setUpdateMessage] = useState("");
  const [updateMessageType, setUpdateMessageType] = useState("success");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const deleteDialogRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (initialUser) return;

    const controller = new AbortController();

    const fetchUser = async () => {
      setIsLoading(true);
      setErrorMessage("");
      const token = localStorage.getItem("token");

      if (!token) {
        setErrorMessage("Sign in to view your profile.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          "http://localhost:3000/api/user/get-single",
          {
            headers: { Authorization: token },
            signal: controller.signal,
          },
        );
        setUser(response.data.user);
      } catch (error) {
        if (controller.signal.aborted) return;
        setErrorMessage(
          error.response?.data?.msg ||
            "We couldn't load your profile. Check your connection and try again.",
        );
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchUser();
    return () => controller.abort();
  }, [initialUser, retryCount]);

  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (isDeleteDialogOpen && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [isDeleteDialogOpen]);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const handleEdit = () => {
    setEditData({
      name: user.name ?? "",
      email: user.email ?? "",
      phone: user.phone?.toString() ?? "",
    });
    setUpdateMessage("");
    setIsEditing(true);
  };

  const handleEditChange = (event) => {
    setEditData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setUpdateMessage("");
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    setUpdateMessage("");
    setIsSaving(true);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        "http://localhost:3000/api/user/update",
        editData,
        { headers: { Authorization: token } },
      );
      setUser(response.data.user);
      setIsEditing(false);
      setUpdateMessageType("success");
      setUpdateMessage(response.data.msg || "Profile updated successfully.");
    } catch (error) {
      setUpdateMessageType("error");
      setUpdateMessage(
        error.response?.data?.msg || "Unable to update your profile.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteDialog = () => {
    setDeleteError("");
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;
    setIsDeleteDialogOpen(false);
    setDeleteError("");
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    setDeleteError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const response = await axios.delete(
        "http://localhost:3000/api/user/delete",
        { headers: { Authorization: token } },
      );
      localStorage.removeItem("token");
      navigate("/login", {
        replace: true,
        state: { message: response.data.msg || "Account deleted successfully." },
      });
    } catch (error) {
      setDeleteError(
        error.response?.data?.msg ||
          error.message ||
          "Unable to delete your account.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  return (
    <main className="profile-page">
      <header className="profile-header">
        <Link className="profile-brand" to="/profile" aria-label="Workspace profile">
          <span className="profile-brand-mark" aria-hidden="true">w</span>
          <span>workspace</span>
        </Link>
        <button className="profile-signout" onClick={handleSignOut} type="button">
          Sign out
        </button>
      </header>

      <div className="profile-main">
        {isLoading ? (
          <section className="profile-state" role="status">
            <span className="profile-loader" aria-hidden="true" />
            <p>Loading your profile...</p>
          </section>
        ) : errorMessage ? (
          <section className="profile-state profile-state-error" role="alert">
            <span className="profile-state-icon" aria-hidden="true">!</span>
            <h1>We can’t show your profile yet.</h1>
            <p>{errorMessage}</p>
            <div className="profile-state-actions">
              <button
                className="profile-primary-button"
                onClick={() => setRetryCount((count) => count + 1)}
                type="button"
              >
                Try again
              </button>
              <Link className="profile-text-link" to="/login">
                Go to sign in
              </Link>
            </div>
          </section>
        ) : (
          <>
            <section className="profile-hero" aria-labelledby="profile-title">
              <div className="profile-hero-copy">
                <p className="profile-eyebrow">YOUR PERSONAL SPACE</p>
                <h1 id="profile-title">Hello, {firstName}.</h1>
                <p>It’s good to have you here. Here are your account details.</p>
              </div>
              <div className="profile-hero-avatar" aria-hidden="true">
                {getInitials(user.name)}
              </div>
              <span className="profile-hero-orbit profile-hero-orbit-one" />
              <span className="profile-hero-orbit profile-hero-orbit-two" />
            </section>

            <section className="profile-details" aria-labelledby="details-title">
              <div className="profile-details-heading">
                <div>
                  <p className="profile-eyebrow">ACCOUNT</p>
                  <h2 id="details-title">Your details</h2>
                </div>
                {!isEditing && (
                  <button
                    className="profile-edit-button"
                    onClick={handleEdit}
                    type="button"
                  >
                    Edit profile
                  </button>
                )}
              </div>

              {updateMessage && !isEditing && (
                <div
                  className={`profile-update-message profile-update-${updateMessageType}`}
                  role={updateMessageType === "error" ? "alert" : "status"}
                >
                  <span>{updateMessage}</span>
                  {updateMessageType === "success" && (
                    <button
                      aria-label="Dismiss success message"
                      className="profile-message-close"
                      onClick={() => setUpdateMessage("")}
                      type="button"
                    >
                      ×
                    </button>
                  )}
                </div>
              )}

              {isEditing ? (
                <form className="profile-edit-form" onSubmit={handleSaveProfile}>
                  <div className="profile-edit-fields">
                    <div className="profile-edit-field">
                      <label htmlFor="profile-name">Name</label>
                      <input
                        autoComplete="name"
                        id="profile-name"
                        name="name"
                        onChange={handleEditChange}
                        required
                        type="text"
                        value={editData.name}
                      />
                    </div>
                    <div className="profile-edit-field">
                      <label htmlFor="profile-email">Email address</label>
                      <input
                        autoComplete="email"
                        id="profile-email"
                        name="email"
                        onChange={handleEditChange}
                        required
                        type="email"
                        value={editData.email}
                      />
                    </div>
                    <div className="profile-edit-field">
                      <label htmlFor="profile-phone">Phone number (optional)</label>
                      <input
                        autoComplete="tel"
                        id="profile-phone"
                        inputMode="numeric"
                        maxLength={15}
                        name="phone"
                        onChange={handleEditChange}
                        pattern="[0-9]*"
                        type="tel"
                        value={editData.phone}
                      />
                    </div>
                  </div>

                  {updateMessage && (
                    <p className="profile-update-message profile-update-error" role="alert">
                      {updateMessage}
                    </p>
                  )}

                  <div className="profile-edit-actions">
                    <button
                      className="profile-primary-button"
                      disabled={isSaving}
                      type="submit"
                    >
                      {isSaving ? "Saving..." : "Save changes"}
                    </button>
                    <button
                      className="profile-cancel-button"
                      disabled={isSaving}
                      onClick={handleCancelEdit}
                      type="button"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <dl className="profile-detail-list">
                  <div className="profile-detail-row">
                    <dt>
                      <span className="profile-detail-icon" aria-hidden="true">N</span>
                      Name
                    </dt>
                    <dd>{user.name}</dd>
                  </div>
                  <div className="profile-detail-row">
                    <dt>
                      <span className="profile-detail-icon" aria-hidden="true">@</span>
                      Email address
                    </dt>
                    <dd>{user.email}</dd>
                  </div>
                  <div className="profile-detail-row">
                    <dt>
                      <span className="profile-detail-icon" aria-hidden="true">+</span>
                      Phone number
                    </dt>
                    <dd>{user.phone ?? "Not provided"}</dd>
                  </div>
                </dl>
              )}

              <div className="profile-danger-zone">
                <div className="profile-danger-zone-copy">
                  <h3>Delete account</h3>
                  <p>Permanently remove your account and profile details.</p>
                </div>
                <button
                  className="profile-delete-trigger"
                  onClick={handleOpenDeleteDialog}
                  type="button"
                >
                  Delete account
                </button>
              </div>
            </section>

            <div className="profile-footer">
              <p>
                Need a different account?{" "}
                <button className="profile-inline-button" onClick={handleSignOut} type="button">
                  Sign out
                </button>
              </p>
            </div>
          </>
        )}
      </div>

      {isDeleteDialogOpen && (
        <dialog
          aria-describedby="profile-delete-description"
          aria-labelledby="profile-delete-title"
          aria-modal="true"
          className="profile-delete-dialog"
          onCancel={(event) => {
            if (isDeleting) {
              event.preventDefault();
              return;
            }
            handleCloseDeleteDialog();
          }}
          onClose={handleCloseDeleteDialog}
          ref={deleteDialogRef}
          role="alertdialog"
        >
          <span className="profile-delete-icon" aria-hidden="true">!</span>
          <p className="profile-eyebrow">ACCOUNT DELETION</p>
          <h2 id="profile-delete-title">Delete your account?</h2>
          <p id="profile-delete-description">
            This permanently deletes your account and its profile details. You
            can’t undo this action.
          </p>
          {deleteError && (
            <p className="profile-delete-error" role="alert">
              {deleteError}
            </p>
          )}
          <div className="profile-delete-actions">
            <button
              autoFocus
              className="profile-cancel-button"
              disabled={isDeleting}
              onClick={() => deleteDialogRef.current?.close()}
              type="button"
            >
              Cancel
            </button>
            <button
              className="profile-delete-confirm"
              disabled={isDeleting}
              onClick={handleDeleteAccount}
              type="button"
            >
              {isDeleting ? "Deleting..." : "Delete account"}
            </button>
          </div>
        </dialog>
      )}
    </main>
  );
};

export default Profile;
