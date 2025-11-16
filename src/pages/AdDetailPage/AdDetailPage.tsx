import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import { getAd, approveAd, rejectAd, requestChanges, getAds } from '../../utils/avito-api';
import { Ad } from '../../types';
import AdGallery from '../../components/AdGallery/AdGallery';
import AdInfo from '../../components/AdInfo/AdInfo';
import AdCharacteristics from '../../components/AdCharacteristics/AdCharacteristics';
import ModerationHistory from '../../components/ModerationHistory/ModerationHistory';
import SellerInfo from '../../components/SellerInfo/SellerInfo';
import ModerationActions from '../../components/ModerationActions/ModerationActions';
import RejectDialog from '../../components/RejectDialog/RejectDialog';
import './AdDetailPage.css';

export default function AdDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [revisionDialogOpen, setRevisionDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectComment, setRejectComment] = useState('');
  const [revisionReason, setRevisionReason] = useState('');
  const [revisionComment, setRevisionComment] = useState('');

  // TODO: обработка ошибок
  const adQuery = useQuery({
    queryKey: ['ad', id],
    queryFn: () => getAd(Number(id)),
  });
  const ad = adQuery.data;
  const isLoading = adQuery.isLoading;

  const { data: allAds } = useQuery({
    queryKey: ['ads', 'all'],
    queryFn: () => getAds({ page: 1, limit: 1000 }),
  });

  const adIndex = allAds?.ads?.findIndex((a: Ad) => a.id === Number(id)) ?? -1;
  let nextAd = null;
  let prevAd = null;
  if (adIndex >= 0) {
    if (adIndex < (allAds?.ads?.length ?? 0) - 1) {
      nextAd = allAds?.ads[adIndex + 1];
    }
    if (adIndex > 0) {
      prevAd = allAds?.ads[adIndex - 1];
    }
  }

  // const getNextAdId = () => {
  //   return allAds?.ads[adIndex + 1]?.id;
  // };

  const approve = useMutation({
    mutationFn: () => approveAd(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ad', id] });
      queryClient.invalidateQueries({ queryKey: ['ads'] });
    },
  });

  const reject = useMutation({
    mutationFn: () => {
      const payload: { reason: string; comment?: string } = { reason: rejectReason };
      if (rejectReason === 'Другое' && rejectComment.trim()) {
        payload.comment = rejectComment.trim();
      } else if (rejectComment.trim()) {
        payload.comment = rejectComment.trim();
      }
      return rejectAd(Number(id), payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ad', id] });
      queryClient.invalidateQueries({ queryKey: ['ads'] });
      setRejectDialogOpen(false);
      setRejectReason('');
      setRejectComment('');
    },
  });

  const revision = useMutation({
    mutationFn: async () => {
      let revisionPayload: { reason: string; comment?: string } = { reason: revisionReason };
      if (revisionReason === 'Другое') {
        if (revisionComment.trim()) {
          revisionPayload.comment = revisionComment.trim();
        }
      } else if (revisionComment.trim()) {
        revisionPayload.comment = revisionComment.trim();
      }
      return requestChanges(Number(id), revisionPayload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ad', id] });
      queryClient.invalidateQueries({ queryKey: ['ads'] });
      setRevisionDialogOpen(false);
      setRevisionReason('');
      setRevisionComment('');
    },
  });

  if (isLoading) return <CircularProgress />;
  if (!ad) return <Typography>Не найдено</Typography>;


  const handleReject = () => {
    if (!rejectReason) {
      alert('Укажите причину');
      return;
    }
    if (rejectReason === 'Другое' && !rejectComment.trim()) {
      alert('Укажите причину в поле "Другое"');
      return;
    }
    reject.mutate();
  };

  const handleRevision = () => {
    if (!revisionReason) {
      alert('Укажите причину');
      return;
    }
    if (revisionReason === 'Другое' && !revisionComment.trim()) {
      alert('Укажите причину в поле "Другое"');
      return;
    }
    revision.mutate();
  };

  const handleApprove = () => {
    approve.mutate();
  };

  return (
    <Box>
      <Box className="navigationButtons">
        <Button onClick={() => navigate('/list')} variant="outlined">
          ← К списку
        </Button>
        {prevAd && (
          <Button 
            onClick={() => navigate(`/item/${prevAd.id}`)} 
            variant="outlined"
          >
            ← Предыдущее
          </Button>
        )}
        {nextAd && (
          <Button 
            onClick={() => navigate(`/item/${nextAd.id}`)} 
            variant="contained"
            color="primary"
          >
            Дальше →
          </Button>
        )}
      </Box>

      <Box className="contentContainer">
        <Box className="leftColumn">
          <AdGallery images={ad.images} />
          <AdInfo
            title={ad.title}
            category={ad.category}
            description={ad.description}
          />
          <AdCharacteristics characteristics={ad.characteristics} />
        </Box>

        <Box className="rightColumn">
          <ModerationHistory history={ad.moderationHistory} />
          <SellerInfo seller={ad.seller} />
          <ModerationActions
            onApprove={handleApprove}
            onReject={() => setRejectDialogOpen(true)}
            onRequestChanges={() => setRevisionDialogOpen(true)}
            isApproveLoading={approve.isPending}
            isRejectLoading={reject.isPending}
            isRevisionLoading={revision.isPending}
          />
        </Box>
      </Box>


      <RejectDialog
        open={rejectDialogOpen}
        reason={rejectReason}
        comment={rejectComment}
        onClose={() => {
          setRejectDialogOpen(false);
          setRejectReason('');
          setRejectComment('');
        }}
        onReasonChange={setRejectReason}
        onCommentChange={setRejectComment}
        onSubmit={handleReject}
        isLoading={reject.isPending}
        title="Отклонение"
      />
      <RejectDialog
        open={revisionDialogOpen}
        reason={revisionReason}
        comment={revisionComment}
        onClose={() => {
          setRevisionDialogOpen(false);
          setRevisionReason('');
          setRevisionComment('');
        }}
        onReasonChange={setRevisionReason}
        onCommentChange={setRevisionComment}
        onSubmit={handleRevision}
        isLoading={revision.isPending}
        title="Вернуть на доработку"
      />

    </Box>
  );
}

