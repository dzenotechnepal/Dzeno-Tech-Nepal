import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BriefcaseBusiness, ExternalLink, Mail, MessageSquare, Phone, RefreshCw, Search,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import api from '../api/axios';

const TABS = {
  inquiries: {
    label: 'Project inquiries',
    icon: MessageSquare,
    statuses: ['new', 'in_progress', 'resolved', 'archived'],
    subjectLabel: 'Service',
  },
  applications: {
    label: 'Job applications',
    icon: BriefcaseBusiness,
    statuses: ['new', 'reviewing', 'shortlisted', 'rejected', 'hired'],
    subjectLabel: 'Position',
  },
};

const statusBadge = (status) => {
  if (status === 'new') return 'blue';
  if (['rejected', 'archived'].includes(status)) return 'red';
  if (['in_progress', 'reviewing'].includes(status)) return 'yellow';
  return 'green';
};
const label = (status) => status.replace('_', ' ');
const when = (date) => new Date(date).toLocaleString('en-NP', { dateStyle: 'medium', timeStyle: 'short' });

/** Notify the sidebar badge that counts may have changed */
const announceChange = () => window.dispatchEvent(new Event('submissions:changed'));

const Submissions = () => {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'applications' ? 'applications' : 'inquiries';
  const config = TABS[tab];

  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      const [list, counts] = await Promise.all([
        api.get(`/submissions/${tab}`),
        api.get('/submissions/summary').catch(() => null),
      ]);
      setItems(list.data.data || []);
      if (counts) setSummary(counts.data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load submissions');
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => { void loadItems(); }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadItems]);

  const switchTab = (key) => {
    setStatusFilter('all');
    setQuery('');
    setParams(key === 'inquiries' ? {} : { tab: key });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return [item.name, item.email, item.company, item.country, item.service, item.position, item.message]
        .some((v) => v && String(v).toLowerCase().includes(q));
    });
  }, [items, query, statusFilter]);

  const save = async (item, changes) => {
    try {
      const res = await api.patch(`/submissions/${tab}/${item._id}`, changes);
      const updated = res.data.data;
      setItems((prev) => prev.map((current) => (current._id === item._id ? { ...current, ...updated } : current)));
      setSelected((current) => (current && current._id === item._id ? { ...current, ...updated } : current));
      announceChange();
      const counts = await api.get('/submissions/summary').catch(() => null);
      if (counts) setSummary(counts.data.data);
      toast.success('Saved');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
      return false;
    }
  };

  const newCount = (key) => (key === 'inquiries' ? summary?.newInquiries : summary?.newApplications) || 0;

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Website submissions</h1>
          <p className="text-secondary">Project inquiries from the contact form and job applications from the careers page.</p>
        </div>
        <button className="btn btn-outline" onClick={loadItems} disabled={loading}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="card submission-tabs" role="tablist" aria-label="Submission type">
        {Object.entries(TABS).map(([key, t]) => {
          const Icon = t.icon;
          const count = newCount(key);
          return (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              className={`btn ${tab === key ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => switchTab(key)}
            >
              <Icon size={16} /> {t.label}
              {count > 0 && <span className="count-pill" aria-label={`${count} new`}>{count}</span>}
            </button>
          );
        })}
      </div>

      <div className="card">
        <div className="customer-filters">
          <div className="customer-search">
            <Search size={16} className="customer-search-icon" />
            <input
              className="input"
              type="search"
              placeholder={`Search name, email, ${tab === 'inquiries' ? 'company, country, service' : 'position'} or message`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search submissions"
            />
          </div>
          <select
            className="select customer-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            {config.statuses.map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="empty-state">Loading submissions...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <Mail size={36} className="text-secondary" />
            <h3>{items.length === 0 ? 'No submissions yet' : 'No matches'}</h3>
            <p className="text-secondary">
              {items.length === 0 ? 'New website submissions will appear here.' : 'Try a different search or status.'}
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Received</th>
                  <th>From</th>
                  <th>{config.subjectLabel}</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr
                    key={item._id}
                    className={`submission-row${item.status === 'new' ? ' is-new' : ''}`}
                    onClick={() => setSelected(item)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(item); } }}
                    tabIndex={0}
                    aria-label={`Open submission from ${item.name}`}
                  >
                    <td style={{ whiteSpace: 'nowrap' }}>{when(item.createdAt)}</td>
                    <td>
                      <strong>{item.name}</strong>
                      <small className="text-secondary" style={{ display: 'block' }}>{item.email}</small>
                      {tab === 'inquiries' && (item.company || item.country) && (
                        <small className="text-secondary" style={{ display: 'block' }}>
                          {[item.company, item.country].filter(Boolean).join(', ')}
                        </small>
                      )}
                    </td>
                    <td>
                      {tab === 'inquiries' ? item.service : item.position}
                      <small className="text-secondary" style={{ display: 'block' }}>
                        {tab === 'inquiries' ? item.budget : item.applicationType}
                      </small>
                    </td>
                    <td><div className="submission-preview">{item.message}</div></td>
                    <td><Badge type={statusBadge(item.status)}>{label(item.status)}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <SubmissionDetail
          key={selected._id}
          item={selected}
          tab={tab}
          statuses={config.statuses}
          onClose={() => setSelected(null)}
          onSave={save}
        />
      )}
    </div>
  );
};

const SubmissionDetail = ({ item, tab, statuses, onClose, onSave }) => {
  const [status, setStatus] = useState(item.status);
  const [notes, setNotes] = useState(item.adminNotes || '');
  const [saving, setSaving] = useState(false);
  const dirty = status !== item.status || notes !== (item.adminNotes || '');

  const subject = tab === 'inquiries'
    ? `Re: your ${item.service || 'project'} inquiry`
    : `Re: your application for ${item.position}`;
  const replyHref = `mailto:${item.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi ${item.name.split(' ')[0]},\n\n`)}`;

  const isSafeUrl = (url) => /^https?:\/\//i.test(url || '');

  const fields = tab === 'inquiries'
    ? [
        ['Service', item.service],
        ['Budget', item.budget],
        ['Company', item.company],
        ['Country', item.country],
        ['Preferred contact', item.preferredContact],
        ['Phone', item.phone && <a href={`tel:${item.phone.replace(/[^\d+]/g, '')}`}><Phone size={13} /> {item.phone}</a>],
        ['Sent from', isSafeUrl(item.source) && (
          <a href={item.source} target="_blank" rel="noopener noreferrer">
            {item.source.replace(/^https?:\/\/[^/]+/, '') || '/'} <ExternalLink size={12} />
          </a>
        )],
        ['Received', when(item.createdAt)],
      ]
    : [
        ['Position', item.position],
        ['Application type', item.applicationType],
        ['Phone', item.phone && <a href={`tel:${item.phone.replace(/[^\d+]/g, '')}`}><Phone size={13} /> {item.phone}</a>],
        ['Portfolio', isSafeUrl(item.portfolio) ? (
          <a href={item.portfolio} target="_blank" rel="noopener noreferrer">{item.portfolio} <ExternalLink size={12} /></a>
        ) : item.portfolio],
        ['Received', when(item.createdAt)],
      ];

  const submit = async () => {
    setSaving(true);
    const ok = await onSave(item, { status, adminNotes: notes });
    setSaving(false);
    if (ok) onClose();
  };

  return (
    <Modal isOpen onClose={onClose} size="lg" title={`${item.name} · ${tab === 'inquiries' ? 'Project inquiry' : 'Job application'}`}>
      <p style={{ marginTop: '-12px', marginBottom: '18px' }}>
        <a href={`mailto:${item.email}`}>{item.email}</a>
      </p>

      <dl className="detail-grid">
        {fields.filter(([, value]) => value).map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="detail-section">
        <div className="text-sm text-secondary">Message</div>
        <div className="detail-message">{item.message}</div>
      </div>

      <div className="detail-section grid" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)', gap: '14px' }}>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label" htmlFor="submission-status">Status</label>
          <select id="submission-status" className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
            {statuses.map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </select>
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label" htmlFor="submission-notes">Internal notes</label>
          <textarea
            id="submission-notes"
            className="input"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Only visible to the admin team"
            style={{ resize: 'vertical', minHeight: '80px' }}
          />
        </div>
      </div>

      <div className="detail-actions">
        <a className="btn btn-outline" href={replyHref}>
          <Mail size={16} /> Reply by email
        </a>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-outline" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={submit} disabled={!dirty || saving}>
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default Submissions;
